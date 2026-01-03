import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Shield,
  Clock,
  Star,
  CheckCircle2,
  TrendingUp,
  Users,
  Eye,
  Award,
  Zap,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

interface TrustScoreBreakdown {
  category: string;
  points: number;
  maxPoints: number;
  description: string;
  status: "complete" | "partial" | "incomplete";
}

const trustScoreBreakdown: TrustScoreBreakdown[] = [
  { category: "Account Verification", points: 15, maxPoints: 15, description: "Email, phone, ID verified", status: "complete" },
  { category: "Job Completion Rate", points: 23, maxPoints: 25, description: "92% completion rate", status: "partial" },
  { category: "Client Ratings", points: 28, maxPoints: 30, description: "4.8/5 average rating", status: "partial" },
  { category: "Response Time", points: 12, maxPoints: 15, description: "Avg 2.5 hours", status: "partial" },
  { category: "Account Age", points: 10, maxPoints: 10, description: "Member for 2+ years", status: "complete" },
  { category: "Platform Activity", points: 4, maxPoints: 5, description: "Active weekly", status: "partial" },
];

const metrics = {
  profileViews: 342,
  proposalToHire: 18,
  avgResponseTime: "2.5h",
  jobSuccessRate: 96,
  clientSatisfaction: 4.8,
  repeatClientRate: 35,
};

const skillEndorsements = [
  { skill: "React", endorsements: 12, verified: true },
  { skill: "UI/UX Design", endorsements: 8, verified: true },
  { skill: "TypeScript", endorsements: 6, verified: false },
  { skill: "Node.js", endorsements: 5, verified: false },
  { skill: "Figma", endorsements: 4, verified: true },
];

const ProfileStatsTab = () => {
  const totalTrustScore = trustScoreBreakdown.reduce((acc, item) => acc + item.points, 0);
  const maxTrustScore = trustScoreBreakdown.reduce((acc, item) => acc + item.maxPoints, 0);

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Trust Score */}
        <div className="lg:col-span-1">
          <div className="p-6 rounded-2xl bg-card border border-border/50 sticky top-6">
            <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Trust Score
            </h3>
            
            {/* Circular Progress */}
            <div className="relative w-40 h-40 mx-auto mb-6">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="hsl(var(--secondary))"
                  strokeWidth="12"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${(totalTrustScore / maxTrustScore) * 440} 440`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-display font-bold text-foreground">{totalTrustScore}</span>
                <span className="text-sm text-muted-foreground">of {maxTrustScore}</span>
              </div>
            </div>

            {/* Breakdown */}
            <div className="space-y-3">
              {trustScoreBreakdown.map((item) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-muted-foreground">{item.category}</span>
                    <span className="font-medium text-foreground">{item.points}/{item.maxPoints}</span>
                  </div>
                  <Progress 
                    value={(item.points / item.maxPoints) * 100} 
                    className="h-1.5"
                  />
                </div>
              ))}
            </div>

            <Button variant="outline" className="w-full mt-4">
              Improve Score
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Eye className="w-4 h-4" />
                <span className="text-sm">Profile Views</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">{metrics.profileViews}</p>
              <p className="text-xs text-muted-foreground">Last 30 days</p>
            </div>

            <div className="p-4 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">Hire Rate</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">{metrics.proposalToHire}%</p>
              <p className="text-xs text-accent">Above average</p>
            </div>

            <div className="p-4 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Response Time</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">{metrics.avgResponseTime}</p>
              <p className="text-xs text-muted-foreground">Target: &lt;2h</p>
            </div>

            <div className="p-4 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-sm">Job Success</span>
              </div>
              <p className="text-2xl font-display font-bold text-accent">{metrics.jobSuccessRate}%</p>
              <p className="text-xs text-accent">Top 10%</p>
            </div>

            <div className="p-4 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Star className="w-4 h-4" />
                <span className="text-sm">Client Rating</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">{metrics.clientSatisfaction}</p>
              <div className="flex gap-0.5 mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-3 h-3 ${star <= Math.round(metrics.clientSatisfaction) ? "fill-warning text-warning" : "text-muted"}`}
                  />
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <Users className="w-4 h-4" />
                <span className="text-sm">Repeat Clients</span>
              </div>
              <p className="text-2xl font-display font-bold text-foreground">{metrics.repeatClientRate}%</p>
              <p className="text-xs text-muted-foreground">Come back again</p>
            </div>
          </div>

          {/* Skill Endorsements */}
          <div className="p-6 rounded-2xl bg-card border border-border/50">
            <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Skill Endorsements
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Clients can endorse your skills after project completion. Verified badges indicate skills backed by multiple clients.
            </p>
            
            <div className="space-y-3">
              {skillEndorsements.map((item) => (
                <div
                  key={item.skill}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/30"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-foreground">{item.skill}</span>
                    {item.verified && (
                      <Badge className="bg-primary/10 text-primary border-primary/20 gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1">
                      {[...Array(Math.min(item.endorsements, 3))].map((_, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-xs text-primary"
                        >
                          {String.fromCharCode(65 + i)}
                        </div>
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {item.endorsements} endorsement{item.endorsements !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Improvement Tips */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-warning/5 to-warning/10 border border-warning/20">
            <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-warning" />
              Profile Improvement Tips
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-card/50">
                <AlertCircle className="w-5 h-5 text-warning mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Add more portfolio items</p>
                  <p className="text-sm text-muted-foreground">
                    Profiles with 5+ portfolio items get 3x more views
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-card/50">
                <AlertCircle className="w-5 h-5 text-warning mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Improve response time</p>
                  <p className="text-sm text-muted-foreground">
                    Aim to respond within 2 hours to boost your trust score
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-card/50">
                <AlertCircle className="w-5 h-5 text-warning mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Complete skill tests</p>
                  <p className="text-sm text-muted-foreground">
                    Verified skills increase your visibility in search results
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileStatsTab;
