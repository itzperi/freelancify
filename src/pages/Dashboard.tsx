import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Briefcase,
  DollarSign,
  MessageSquare,
  FileText,
  Bell,
  Settings,
  Search,
  LogOut,
  Zap,
  Target,
  Award,
  BookOpen,
  TrendingUp,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import ActiveJobsTab from "@/components/dashboard/ActiveJobsTab";
import FindWorkTab from "@/components/dashboard/FindWorkTab";
import ProposalsTab from "@/components/dashboard/ProposalsTab";
import EarningsTab from "@/components/dashboard/EarningsTab";
import ProfileStatsTab from "@/components/dashboard/ProfileStatsTab";
import LearningHubTab from "@/components/dashboard/LearningHubTab";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("active-jobs");
  const [profile, setProfile] = useState<any>(null);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();

  const tabs = profile?.role === "client"
    ? [
        { id: "active-jobs", label: "My Jobs", icon: Briefcase },
        { id: "proposals", label: "Proposals", icon: FileText },
        { id: "earnings", label: "Spending", icon: DollarSign },
        { id: "profile-stats", label: "Profile & Stats", icon: Award },
      ]
    : [
        { id: "active-jobs", label: "Active Jobs", icon: Briefcase },
        { id: "find-work", label: "Find Work", icon: Search },
        { id: "proposals", label: "Proposals", icon: FileText },
        { id: "earnings", label: "Earnings", icon: DollarSign },
        { id: "profile-stats", label: "Profile & Stats", icon: Award },
        { id: "learning", label: "Learning Hub", icon: BookOpen },
      ];

  useEffect(() => {
    const loadUserData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/login");
        return;
      }

      // Load profile
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", session.user.id)
        .single();

      if (profileError) {
        console.error("Error loading profile:", profileError);
      } else {
        setProfile(profileData);
      }

      // Load unread notifications count
      const { count: notificationCount } = await supabase
        .from("notifications")
        .select("*", { count: "exact", head: true })
        .eq("user_id", session.user.id)
        .eq("read", false);

      setUnreadNotifications(notificationCount || 0);

      // Load unread messages count
      const { count: messageCount } = await supabase
        .from("messages")
        .select("*", { count: "exact", head: true })
        .eq("receiver_id", session.user.id)
        .eq("read", false);

      setUnreadMessages(messageCount || 0);
    };

    const setupSubscriptions = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      // Set up real-time subscriptions
      const notificationsChannel = supabase
        .channel(`notifications:${session.user.id}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "notifications",
            filter: `user_id=eq.${session.user.id}`,
          },
          () => {
            loadUserData();
          }
        )
        .subscribe();

      const messagesChannel = supabase
        .channel(`messages:${session.user.id}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "messages",
            filter: `receiver_id=eq.${session.user.id}`,
          },
          () => {
            loadUserData();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(notificationsChannel);
        supabase.removeChannel(messagesChannel);
      };
    };

    loadUserData();
    setupSubscriptions();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
  };

  const getUserDisplayName = () => {
    if (!profile) return "User";
    if (profile.first_name) {
      return profile.last_name ? `${profile.first_name} ${profile.last_name}` : profile.first_name;
    }
    return "User";
  };

  const getUserInitials = () => {
    if (!profile) return "U";
    const first = profile.first_name?.charAt(0) || "";
    const last = profile.last_name?.charAt(0) || "";
    return (first + last).toUpperCase() || "U";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border hidden lg:flex flex-col z-50">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-display font-bold text-foreground">
              Freelancify
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg transition-colors text-left ${
                  activeTab === tab.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-8">
            <p className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
              Quick Access
            </p>
            <div className="space-y-1">
              {[
                { icon: MessageSquare, label: "Messages", badge: unreadMessages },
                { icon: Bell, label: "Notifications", badge: unreadNotifications },
                { icon: Settings, label: "Settings" },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={`/${item.label.toLowerCase()}`}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  {item.badge && item.badge > 0 && (
                    <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* User */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
              {getUserInitials()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{getUserDisplayName()}</p>
              <p className="text-xs text-muted-foreground">{profile?.title || "Freelancer"}</p>
            </div>
            <Button variant="ghost" size="icon" className="shrink-0" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-2xl font-display font-bold text-foreground">
                Welcome back, {profile?.first_name || "User"}! 👋
              </h1>
              <p className="text-muted-foreground">
                Here's what's happening with your freelance business today.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/notifications">
                <Button variant="outline" size="icon" className="relative">
                  <Bell className="w-5 h-5" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center">
                      {unreadNotifications > 9 ? "9+" : unreadNotifications}
                    </span>
                  )}
                </Button>
              </Link>
              {profile?.role === "client" ? (
                <Link to="/post-job">
                  <Button variant="hero">Post a Job</Button>
                </Link>
              ) : (
                <Button variant="hero" onClick={() => setActiveTab("find-work")}>
                  Find New Work
                </Button>
              )}
            </div>
          </div>

          {/* Mobile Tab Navigation */}
          <div className="lg:hidden px-6 pb-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveTab(tab.id)}
                  className="shrink-0"
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </Button>
              ))}
            </div>
          </div>
        </header>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === "active-jobs" && <ActiveJobsTab />}
          {activeTab === "find-work" && <FindWorkTab />}
          {activeTab === "proposals" && <ProposalsTab />}
          {activeTab === "earnings" && <EarningsTab />}
          {activeTab === "profile-stats" && <ProfileStatsTab />}
          {activeTab === "learning" && <LearningHubTab />}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
