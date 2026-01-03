import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Clock, 
  DollarSign, 
  MapPin, 
  Star, 
  Briefcase,
  ArrowRight,
  Shield
} from "lucide-react";
import { formatINRRange } from "@/lib/currency";

export interface Job {
  id: string;
  title: string;
  description: string;
  budget: {
    min: number;
    max: number;
    type: "fixed" | "hourly";
  };
  category: string;
  subcategory: string;
  skills: string[];
  postedAt: string;
  deadline: string;
  proposals: number;
  client: {
    name: string;
    rating: number;
    totalSpent: string;
    verified: boolean;
    location: string;
  };
  urgency?: "normal" | "urgent";
  experienceLevel: "beginner" | "intermediate" | "expert";
}

interface JobCardProps {
  job: Job;
}

const JobCard = ({ job }: JobCardProps) => {
  const getExperienceBadgeColor = (level: string) => {
    switch (level) {
      case "beginner":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "intermediate":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "expert":
        return "bg-purple-500/10 text-purple-600 border-purple-500/20";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <div className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" className="text-xs">
              {job.category}
            </Badge>
            {job.urgency === "urgent" && (
              <Badge className="bg-warning/10 text-warning border-warning/20 text-xs">
                Urgent
              </Badge>
            )}
            <Badge className={`text-xs ${getExperienceBadgeColor(job.experienceLevel)}`}>
              {job.experienceLevel.charAt(0).toUpperCase() + job.experienceLevel.slice(1)}
            </Badge>
          </div>
          <Link to={`/jobs/${job.id}`}>
            <h3 className="text-lg font-display font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {job.title}
            </h3>
          </Link>
        </div>
        
        {/* Budget */}
        <div className="text-right shrink-0">
          <p className="text-lg font-display font-bold text-foreground">
            {formatINRRange(job.budget.min, job.budget.max)}
          </p>
          <p className="text-xs text-muted-foreground">
            {job.budget.type === "fixed" ? "Fixed Price" : "Per Hour"}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
        {job.description}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {job.skills.slice(0, 5).map((skill) => (
          <span
            key={skill}
            className="px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground"
          >
            {skill}
          </span>
        ))}
        {job.skills.length > 5 && (
          <span className="px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground">
            +{job.skills.length - 5} more
          </span>
        )}
      </div>

      {/* Meta Info */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>Posted {job.postedAt}</span>
        </div>
        <div className="flex items-center gap-1">
          <Briefcase className="w-4 h-4" />
          <span>{job.proposals} proposals</span>
        </div>
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          <span>{job.client.location}</span>
        </div>
      </div>

      {/* Client Info & CTA */}
      <div className="flex items-center justify-between pt-4 border-t border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
            {job.client.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">{job.client.name}</span>
              {job.client.verified && (
                <Shield className="w-4 h-4 text-accent" />
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-warning text-warning" />
                <span>{job.client.rating}</span>
              </div>
              <span>•</span>
              <span>{job.client.totalSpent}</span>
            </div>
          </div>
        </div>

        <Button variant="ghost" size="sm" asChild className="group/btn">
          <Link to={`/jobs/${job.id}`}>
            View Details
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default JobCard;
