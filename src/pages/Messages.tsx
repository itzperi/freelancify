import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Send, ArrowLeft, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

const Messages = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [threads, setThreads] = useState<any[]>([]);
  const [selectedThread, setSelectedThread] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const loadData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/login");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", session.user.id)
        .single();

      setCurrentUser(profile);

      // Load message threads
      const { data: messagesData } = await supabase
        .from("messages")
        .select("*")
        .or(`sender_id.eq.${session.user.id},receiver_id.eq.${session.user.id}`)
        .order("created_at", { ascending: true });

      if (messagesData) {
        // Group messages by thread
        const threadMap = new Map();
        
        messagesData.forEach((msg) => {
          const otherUserId = msg.sender_id === session.user.id ? msg.receiver_id : msg.sender_id;
          const threadKey = msg.job_id 
            ? `${Math.min(msg.sender_id, msg.receiver_id)}-${Math.max(msg.sender_id, msg.receiver_id)}-${msg.job_id}`
            : `${Math.min(msg.sender_id, msg.receiver_id)}-${Math.max(msg.sender_id, msg.receiver_id)}`;

          if (!threadMap.has(threadKey)) {
            threadMap.set(threadKey, {
              id: threadKey,
              otherUserId,
              jobId: msg.job_id,
              lastMessage: msg,
              unreadCount: 0,
            });
          }

          const thread = threadMap.get(threadKey);
          if (new Date(msg.created_at) > new Date(thread.lastMessage.created_at)) {
            thread.lastMessage = msg;
          }
          if (!msg.read && msg.receiver_id === session.user.id) {
            thread.unreadCount++;
          }
        });

        // Load other user profiles
        const threadsWithProfiles = await Promise.all(
          Array.from(threadMap.values()).map(async (thread) => {
            const { data: otherUser } = await supabase
              .from("profiles")
              .select("first_name, last_name, company_name, avatar_url")
              .eq("id", thread.otherUserId)
              .single();

            return {
              ...thread,
              otherUser: otherUser || { first_name: "Unknown", last_name: "User" },
            };
          })
        );

        setThreads(threadsWithProfiles.sort((a, b) => 
          new Date(b.lastMessage.created_at).getTime() - new Date(a.lastMessage.created_at).getTime()
        ));
      }

      setLoading(false);
    };

    loadData();

    // Set up real-time subscription
    const channel = supabase
      .channel("messages-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "messages",
        },
        () => {
          loadData();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [navigate]);

  const loadMessages = async (thread: any) => {
    setSelectedThread(thread);
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { data: messagesData } = await supabase
      .from("messages")
      .select("*")
      .or(`sender_id.eq.${session.user.id},receiver_id.eq.${session.user.id}`)
      .or(`sender_id.eq.${thread.otherUserId},receiver_id.eq.${thread.otherUserId}`)
      .order("created_at", { ascending: true });

    if (messagesData) {
      const filtered = messagesData.filter(
        (msg) =>
          (msg.sender_id === session.user.id && msg.receiver_id === thread.otherUserId) ||
          (msg.receiver_id === session.user.id && msg.sender_id === thread.otherUserId)
      );
      setMessages(filtered);

      // Mark messages as read
      const unreadIds = filtered
        .filter((m) => !m.read && m.receiver_id === session.user.id)
        .map((m) => m.id);

      if (unreadIds.length > 0) {
        await supabase
          .from("messages")
          .update({ read: true })
          .in("id", unreadIds);
      }
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedThread) return;

    setSending(true);
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;

    const { error } = await supabase.from("messages").insert({
      sender_id: session.user.id,
      receiver_id: selectedThread.otherUserId,
      job_id: selectedThread.jobId || null,
      content: newMessage.trim(),
      read: false,
    });

    if (error) {
      toast({
        title: "Error sending message",
        description: error.message,
        variant: "destructive",
      });
    } else {
      setNewMessage("");
      // Reload messages
      loadMessages(selectedThread);

      // Create notification for receiver
      await supabase.from("notifications").insert({
        user_id: selectedThread.otherUserId,
        type: "new_message",
        title: "New Message",
        message: `You have a new message from ${currentUser?.first_name || "User"}`,
        related_user_id: session.user.id,
        related_job_id: selectedThread.jobId || null,
      });
    }

    setSending(false);
  };

  const formatTimeAgo = (date: string) => {
    const now = new Date();
    const msgDate = new Date(date);
    const diffInSeconds = Math.floor((now.getTime() - msgDate.getTime()) / 1000);
    
    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return msgDate.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">
            Messages
          </h1>
          <p className="text-muted-foreground">
            Communicate with clients and freelancers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-250px)]">
          {/* Threads List */}
          <div className="lg:col-span-1 border rounded-2xl bg-card overflow-hidden flex flex-col">
            <div className="p-4 border-b">
              <h2 className="font-semibold text-foreground">Conversations</h2>
            </div>
            <ScrollArea className="flex-1">
              {loading ? (
                <div className="p-4 text-center text-muted-foreground">
                  <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                  Loading...
                </div>
              ) : threads.length === 0 ? (
                <div className="p-4 text-center text-muted-foreground">
                  No conversations yet
                </div>
              ) : (
                <div className="divide-y">
                  {threads.map((thread) => (
                    <button
                      key={thread.id}
                      onClick={() => loadMessages(thread)}
                      className={`w-full p-4 text-left hover:bg-secondary/50 transition-colors ${
                        selectedThread?.id === thread.id ? "bg-secondary" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>
                            {thread.otherUser?.first_name?.charAt(0) || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-medium text-foreground truncate">
                              {thread.otherUser?.company_name ||
                                `${thread.otherUser?.first_name || ""} ${thread.otherUser?.last_name || ""}`.trim() ||
                                "Unknown User"}
                            </p>
                            {thread.unreadCount > 0 && (
                              <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                                {thread.unreadCount}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">
                            {thread.lastMessage?.content}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatTimeAgo(thread.lastMessage?.created_at)}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>

          {/* Messages */}
          <div className="lg:col-span-2 border rounded-2xl bg-card overflow-hidden flex flex-col">
            {selectedThread ? (
              <>
                <div className="p-4 border-b">
                  <h2 className="font-semibold text-foreground">
                    {selectedThread.otherUser?.company_name ||
                      `${selectedThread.otherUser?.first_name || ""} ${selectedThread.otherUser?.last_name || ""}`.trim() ||
                      "Unknown User"}
                  </h2>
                </div>
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map((msg) => {
                      const isOwn = msg.sender_id === currentUser?.id;
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[70%] rounded-2xl p-3 ${
                              isOwn
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary text-foreground"
                            }`}
                          >
                            <p className="text-sm">{msg.content}</p>
                            <p
                              className={`text-xs mt-1 ${
                                isOwn ? "text-primary-foreground/70" : "text-muted-foreground"
                              }`}
                            >
                              {formatTimeAgo(msg.created_at)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
                <div className="p-4 border-t flex gap-2">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    placeholder="Type a message..."
                    className="flex-1"
                  />
                  <Button onClick={sendMessage} disabled={sending || !newMessage.trim()}>
                    {sending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                Select a conversation to start messaging
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;

