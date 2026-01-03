import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Eye,
  Clock,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Sparkles,
  TrendingUp,
  FileText,
  Star,
  ChevronRight,
  Lightbulb,
} from "lucide-react";

interface Proposal {
  id: string;
  jobTitle: string;
  client: string;
  submittedAt: string;
  amount: string;
  status: "pending" | "viewed" | "interview" | "accepted" | "rejected";
  clientResponse?: string;
}

const mockProposals: Proposal[] = [
  {
    id: "1",
    jobTitle: "React Dashboard Development",
    client: "TechCorp Inc",
    submittedAt: "2 hours ago",
    amount: "$2,500",
    status: "viewed",
  },
  {
    id: "2",
    jobTitle: "Mobile App UI Design",
    client: "StartupXYZ",
    submittedAt: "1 day ago",
    amount: "$1,800",
    status: "interview",
    clientResponse: "We'd like to schedule a call to discuss further.",
  },
  {
    id: "3",
    jobTitle: "E-commerce Website",
    client: "ShopMart",
    submittedAt: "3 days ago",
    amount: "$4,000",
    status: "pending",
  },
  {
    id: "4",
    jobTitle: "Brand Identity Design",
    client: "NewBrand Co",
    submittedAt: "5 days ago",
    amount: "$1,200",
    status: "accepted",
    clientResponse: "Welcome aboard! Let's start the project.",
  },
  {
    id: "5",
    jobTitle: "WordPress Plugin Development",
    client: "BlogMaster",
    submittedAt: "1 week ago",
    amount: "$800",
    status: "rejected",
  },
];

const templates = [
  { id: "1", name: "Quick Introduction", description: "30 seconds to send", uses: 45 },
  { id: "2", name: "Detailed Project Plan", description: "For complex jobs", uses: 23 },
  { id: "3", name: "Portfolio Showcase", description: "Emphasize past work", uses: 38 },
];

const getStatusBadge = (status: Proposal["status"]) => {
  switch (status) {
    case "pending":
      return <Badge variant="secondary" className="gap-1"><Clock className="w-3 h-3" />Pending</Badge>;
    case "viewed":
      return <Badge className="bg-primary/10 text-primary border-primary/20 gap-1"><Eye className="w-3 h-3" />Viewed</Badge>;
    case "interview":
      return <Badge className="bg-purple-500/10 text-purple-600 border-purple-500/20 gap-1"><MessageSquare className="w-3 h-3" />Interview</Badge>;
    case "accepted":
      return <Badge className="bg-accent/10 text-accent border-accent/20 gap-1"><CheckCircle2 className="w-3 h-3" />Accepted</Badge>;
    case "rejected":
      return <Badge className="bg-destructive/10 text-destructive border-destructive/20 gap-1"><XCircle className="w-3 h-3" />Not Selected</Badge>;
  }
};

const ProposalsTab = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const stats = {
    total: mockProposals.length,
    successRate: 18,
    avgResponseTime: "24 hours",
    viewed: mockProposals.filter(p => p.status === "viewed").length,
  };

  const filteredProposals = activeFilter === "all" 
    ? mockProposals 
    : mockProposals.filter(p => p.status === activeFilter);

  return (
    <div className="space-y-6">
      {/* Analytics Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border/50">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <FileText className="w-4 h-4" />
            <span className="text-sm">Total Proposals</span>
          </div>
          <p className="text-2xl font-display font-bold text-foreground">{stats.total}</p>
        </div>
        <div className="p-4 rounded-xl bg-card border border-border/50">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">Success Rate</span>
          </div>
          <p className="text-2xl font-display font-bold text-accent">{stats.successRate}%</p>
          <p className="text-xs text-muted-foreground">Target: &gt;15%</p>
        </div>
        <div className="p-4 rounded-xl bg-card border border-border/50">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Avg Response</span>
          </div>
          <p className="text-2xl font-display font-bold text-foreground">{stats.avgResponseTime}</p>
        </div>
        <div className="p-4 rounded-xl bg-card border border-border/50">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <Eye className="w-4 h-4" />
            <span className="text-sm">Being Reviewed</span>
          </div>
          <p className="text-2xl font-display font-bold text-primary">{stats.viewed}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Proposals List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filter Tabs */}
          <Tabs value={activeFilter} onValueChange={setActiveFilter}>
            <TabsList className="grid grid-cols-5 w-full">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="viewed">Viewed</TabsTrigger>
              <TabsTrigger value="interview">Interview</TabsTrigger>
              <TabsTrigger value="accepted">Won</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Proposal Cards */}
          <div className="space-y-3">
            {filteredProposals.map((proposal) => (
              <div
                key={proposal.id}
                className={`p-4 rounded-xl bg-card border transition-all hover:shadow-md ${
                  proposal.status === "interview" 
                    ? "border-purple-500/30" 
                    : proposal.status === "accepted"
                    ? "border-accent/30"
                    : "border-border/50"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-foreground mb-1">{proposal.jobTitle}</h3>
                    <p className="text-sm text-muted-foreground">{proposal.client}</p>
                  </div>
                  {getStatusBadge(proposal.status)}
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span className="font-medium text-foreground">{proposal.amount}</span>
                  <span>•</span>
                  <span>Submitted {proposal.submittedAt}</span>
                </div>

                {proposal.clientResponse && (
                  <div className="p-3 rounded-lg bg-secondary/50 mb-3">
                    <p className="text-sm text-foreground italic">"{proposal.clientResponse}"</p>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">View Details</Button>
                  {proposal.status === "interview" && (
                    <Button size="sm">Schedule Call</Button>
                  )}
                  {proposal.status === "accepted" && (
                    <Button size="sm" className="bg-accent hover:bg-accent/90">Start Project</Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* AI Analyzer */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">AI Proposal Analyzer</h3>
                <p className="text-xs text-muted-foreground">Premium Feature</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Get AI-powered suggestions to improve your proposals and win more jobs.
            </p>
            <Button size="sm" className="w-full">Analyze My Proposals</Button>
          </div>

          {/* Template Library */}
          <div className="p-4 rounded-xl bg-card border border-border/50">
            <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Template Library
            </h3>
            <div className="space-y-3">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{template.name}</p>
                    <p className="text-xs text-muted-foreground">{template.description}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-3">
              Create Template
            </Button>
          </div>

          {/* Tips */}
          <div className="p-4 rounded-xl bg-card border border-border/50">
            <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-warning" />
              Quick Tips
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Star className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                Personalize each proposal to the client's specific needs
              </li>
              <li className="flex items-start gap-2">
                <Star className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                Include relevant portfolio samples
              </li>
              <li className="flex items-start gap-2">
                <Star className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                Respond within 24 hours of job posting
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProposalsTab;
