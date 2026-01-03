import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Clock,
  Upload,
  MessageSquare,
  Calendar,
  Star,
  AlertTriangle,
} from "lucide-react";

interface ActiveJob {
  id: string;
  title: string;
  client: {
    name: string;
    rating: number;
  };
  progress: number;
  nextMilestone: string;
  deadline: Date;
  pendingDeliverables?: string[];
  budget: string;
  status: "on_track" | "at_risk" | "overdue";
}

const mockActiveJobs: ActiveJob[] = [
  {
    id: "1",
    title: "Logo Design for Coffee Shop",
    client: { name: "Sarah's Cafe", rating: 4.8 },
    progress: 65,
    nextMilestone: "Final Files",
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 14 * 60 * 60 * 1000),
    budget: "$800",
    status: "on_track",
  },
  {
    id: "2",
    title: "E-commerce Website Redesign",
    client: { name: "TechMart", rating: 4.9 },
    progress: 40,
    nextMilestone: "Homepage Design",
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    pendingDeliverables: ["Wireframes Review"],
    budget: "$3,500",
    status: "on_track",
  },
  {
    id: "3",
    title: "Mobile App UI Updates",
    client: { name: "FitTrack Pro", rating: 4.7 },
    progress: 85,
    nextMilestone: "Final Review",
    deadline: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    budget: "$1,200",
    status: "at_risk",
  },
  {
    id: "4",
    title: "Brand Identity Package",
    client: { name: "GreenLeaf Co", rating: 4.5 },
    progress: 20,
    nextMilestone: "Concept Presentation",
    deadline: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    pendingDeliverables: ["Logo Concepts", "Color Palette"],
    budget: "$2,000",
    status: "overdue",
  },
];

const getTimeRemaining = (deadline: Date) => {
  const now = new Date();
  const diff = deadline.getTime() - now.getTime();
  
  if (diff < 0) {
    const overdue = Math.abs(diff);
    const days = Math.floor(overdue / (1000 * 60 * 60 * 24));
    return { text: `${days}d overdue`, isOverdue: true, daysLeft: -days };
  }
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  
  return {
    text: days > 0 ? `${days}d ${hours}h remaining` : `${hours}h remaining`,
    isOverdue: false,
    daysLeft: days,
  };
};

const getDeadlineColor = (daysLeft: number) => {
  if (daysLeft < 0) return "text-destructive";
  if (daysLeft < 3) return "text-warning";
  return "text-accent";
};

const getStatusBadge = (status: ActiveJob["status"]) => {
  switch (status) {
    case "on_track":
      return <Badge className="bg-accent/10 text-accent border-accent/20">On Track</Badge>;
    case "at_risk":
      return <Badge className="bg-warning/10 text-warning border-warning/20">At Risk</Badge>;
    case "overdue":
      return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Overdue</Badge>;
  }
};

const ActiveJobsTab = () => {
  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-card border border-border/50">
          <p className="text-sm text-muted-foreground">Active Projects</p>
          <p className="text-2xl font-display font-bold text-foreground">{mockActiveJobs.length}</p>
        </div>
        <div className="p-4 rounded-xl bg-card border border-border/50">
          <p className="text-sm text-muted-foreground">On Track</p>
          <p className="text-2xl font-display font-bold text-accent">
            {mockActiveJobs.filter(j => j.status === "on_track").length}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-card border border-border/50">
          <p className="text-sm text-muted-foreground">At Risk</p>
          <p className="text-2xl font-display font-bold text-warning">
            {mockActiveJobs.filter(j => j.status === "at_risk").length}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-card border border-border/50">
          <p className="text-sm text-muted-foreground">Overdue</p>
          <p className="text-2xl font-display font-bold text-destructive">
            {mockActiveJobs.filter(j => j.status === "overdue").length}
          </p>
        </div>
      </div>

      {/* Job Cards */}
      {mockActiveJobs.map((job) => {
        const timeInfo = getTimeRemaining(job.deadline);
        
        return (
          <div
            key={job.id}
            className={`p-6 rounded-2xl bg-card border transition-all hover:shadow-md ${
              job.status === "overdue" 
                ? "border-destructive/30" 
                : job.status === "at_risk"
                ? "border-warning/30"
                : "border-border/50"
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                  {job.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>Client: {job.client.name}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-warning text-warning" />
                    <span>{job.client.rating}</span>
                  </div>
                </div>
              </div>
              {getStatusBadge(job.status)}
            </div>

            {/* Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium text-foreground">{job.progress}% Complete</span>
              </div>
              <Progress 
                value={job.progress} 
                className={`h-2 ${
                  job.status === "overdue" ? "[&>div]:bg-destructive" : 
                  job.status === "at_risk" ? "[&>div]:bg-warning" : ""
                }`} 
              />
            </div>

            {/* Milestone & Deadline */}
            <div className="grid grid-cols-2 gap-4 mb-4 p-3 rounded-lg bg-secondary/30">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Next Milestone</p>
                <p className="text-sm font-medium text-foreground">{job.nextMilestone}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Due in</p>
                <p className={`text-sm font-medium flex items-center gap-1 ${getDeadlineColor(timeInfo.daysLeft)}`}>
                  <Clock className="w-4 h-4" />
                  {timeInfo.text}
                </p>
              </div>
            </div>

            {/* Pending Deliverables */}
            {job.pendingDeliverables && job.pendingDeliverables.length > 0 && (
              <div className="mb-4 p-3 rounded-lg bg-warning/10 border border-warning/20">
                <div className="flex items-center gap-2 text-warning mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="text-sm font-medium">Pending Deliverables</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.pendingDeliverables.map((item) => (
                    <Badge key={item} variant="secondary" className="bg-warning/10 text-warning">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
              <Button size="sm" className="gap-2">
                <Upload className="w-4 h-4" />
                Upload Work
              </Button>
              <Button size="sm" variant="outline" className="gap-2">
                <Calendar className="w-4 h-4" />
                Request Extension
              </Button>
              <Button size="sm" variant="ghost" className="gap-2">
                <MessageSquare className="w-4 h-4" />
                Message Client
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ActiveJobsTab;
