import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Search,
  Star,
  Clock,
  Shield,
  Heart,
  ThumbsDown,
  Zap,
  Sparkles,
  DollarSign,
  Filter,
  BookmarkPlus,
  Target,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { supabase } from "@/integrations/supabase/client";
import { formatINRRange } from "@/lib/currency";

interface RecommendedJob {
  id: string;
  title: string;
  description: string;
  budget: { min: number; max: number };
  duration: string;
  type: "fixed" | "hourly";
  client: {
    name: string;
    rating: number;
    totalHires: number;
    paymentVerified: boolean;
  };
  skills: string[];
  postedAt: string;
  proposals: number;
  matchScore: number;
  tags: ("beginner_boost" | "high_budget" | "urgent")[];
}

const mockJobs: RecommendedJob[] = [
  {
    id: "1",
    title: "Mobile App UI Design",
    description: "Looking for clean, modern design for our fitness tracking mobile app. Must have experience with iOS and Android design patterns...",
    budget: { min: 800, max: 1200 },
    duration: "2 weeks",
    type: "fixed",
    client: { name: "TechStart Inc.", rating: 4.9, totalHires: 23, paymentVerified: true },
    skills: ["Figma", "UI/UX", "Mobile Design"],
    postedAt: "3 hours ago",
    proposals: 5,
    matchScore: 92,
    tags: [],
  },
  {
    id: "2",
    title: "WordPress Website Setup",
    description: "Need help setting up a simple WordPress site for my bakery business. Beginner-friendly project with clear requirements...",
    budget: { min: 200, max: 400 },
    duration: "1 week",
    type: "fixed",
    client: { name: "Sweet Treats Bakery", rating: 4.5, totalHires: 3, paymentVerified: true },
    skills: ["WordPress", "Web Design"],
    postedAt: "1 hour ago",
    proposals: 2,
    matchScore: 88,
    tags: ["beginner_boost"],
  },
  {
    id: "3",
    title: "Full Stack E-commerce Platform",
    description: "Building a comprehensive e-commerce platform with React frontend and Node.js backend. Looking for experienced developers...",
    budget: { min: 5000, max: 10000 },
    duration: "2 months",
    type: "fixed",
    client: { name: "GlobalMart", rating: 4.8, totalHires: 45, paymentVerified: true },
    skills: ["React", "Node.js", "PostgreSQL", "AWS"],
    postedAt: "5 hours ago",
    proposals: 12,
    matchScore: 85,
    tags: ["high_budget"],
  },
  {
    id: "4",
    title: "Logo Design - Urgent",
    description: "Need a professional logo for a tech startup. Quick turnaround required. Multiple revision rounds expected...",
    budget: { min: 300, max: 500 },
    duration: "3 days",
    type: "fixed",
    client: { name: "InnovateTech", rating: 4.6, totalHires: 8, paymentVerified: true },
    skills: ["Logo Design", "Branding", "Illustrator"],
    postedAt: "30 minutes ago",
    proposals: 8,
    matchScore: 78,
    tags: ["urgent"],
  },
  {
    id: "5",
    title: "Data Entry Assistant",
    description: "Simple data entry project perfect for beginners. Training provided. Must be detail-oriented...",
    budget: { min: 15, max: 20 },
    duration: "Ongoing",
    type: "hourly",
    client: { name: "DataPro Services", rating: 4.3, totalHires: 120, paymentVerified: true },
    skills: ["Data Entry", "Excel", "Attention to Detail"],
    postedAt: "2 hours ago",
    proposals: 25,
    matchScore: 75,
    tags: ["beginner_boost"],
  },
];

const getTagBadge = (tag: RecommendedJob["tags"][0]) => {
  switch (tag) {
    case "beginner_boost":
      return (
        <Badge className="bg-accent/10 text-accent border-accent/20 gap-1">
          <Sparkles className="w-3 h-3" />
          New Talent Boost
        </Badge>
      );
    case "high_budget":
      return (
        <Badge className="bg-primary/10 text-primary border-primary/20 gap-1">
          <DollarSign className="w-3 h-3" />
          High Budget
        </Badge>
      );
    case "urgent":
      return (
        <Badge className="bg-destructive/10 text-destructive border-destructive/20 gap-1">
          <Zap className="w-3 h-3" />
          Urgent
        </Badge>
      );
  }
};

const FindWorkTab = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [budgetRange, setBudgetRange] = useState([0, 1000000]);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<"recent" | "budget_high" | "budget_low">("recent");

  useEffect(() => {
    loadJobs();
  }, [sortBy]);

  const loadJobs = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from("jobs")
        .select(`
          *,
          profiles:client_id (
            first_name,
            last_name,
            company_name,
            total_spent,
            job_success_rate
          )
        `)
        .eq("status", "open")
        .order("created_at", { ascending: false });

      // Apply sorting
      if (sortBy === "budget_high") {
        query = query.order("budget_max", { ascending: false });
      } else if (sortBy === "budget_low") {
        query = query.order("budget_min", { ascending: true });
      } else {
        query = query.order("created_at", { ascending: false });
      }

      const { data, error } = await query;

      if (error) {
        console.error("Error loading jobs:", error);
      } else {
        // Get proposal counts for each job
        const jobsWithProposals = await Promise.all(
          (data || []).map(async (job) => {
            const { count } = await supabase
              .from("job_proposals")
              .select("*", { count: "exact", head: true })
              .eq("job_id", job.id);
            
            return {
              ...job,
              proposals: count || 0,
              client: {
                name: job.profiles?.company_name || 
                      `${job.profiles?.first_name || ""} ${job.profiles?.last_name || ""}`.trim() ||
                      "Unknown Client",
                rating: job.profiles?.job_success_rate ? (job.profiles.job_success_rate / 20) : 4.5,
                totalHires: 0,
                paymentVerified: true,
              },
            };
          })
        );
        setJobs(jobsWithProposals);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSave = (jobId: string) => {
    setSavedJobs(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const formatTimeAgo = (date: string) => {
    const now = new Date();
    const posted = new Date(date);
    const diffInSeconds = Math.floor((now.getTime() - posted.getTime()) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  return (
    <div className="flex gap-6">
      {/* Filters Sidebar */}
      <div className="w-72 shrink-0 hidden lg:block">
        <div className="sticky top-6 p-4 rounded-2xl bg-card border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </h3>
            <Button variant="ghost" size="sm" className="text-xs">
              Clear all
            </Button>
          </div>

          <Accordion type="multiple" defaultValue={["budget", "duration", "client"]} className="space-y-2">
            <AccordionItem value="budget" className="border-none">
              <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                Budget Range
              </AccordionTrigger>
              <AccordionContent className="pt-2 pb-4">
                <Slider
                  value={budgetRange}
                  onValueChange={setBudgetRange}
                  max={10000}
                  step={100}
                  className="mb-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>₹{budgetRange[0].toLocaleString()}</span>
                  <span>₹{budgetRange[1].toLocaleString()}+</span>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="duration" className="border-none">
              <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                Project Duration
              </AccordionTrigger>
              <AccordionContent className="space-y-2 pt-2">
                {["Hours", "Days", "1-2 Weeks", "1 Month+"].map((duration) => (
                  <div key={duration} className="flex items-center gap-2">
                    <Checkbox id={duration} />
                    <label htmlFor={duration} className="text-sm text-muted-foreground">
                      {duration}
                    </label>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="client" className="border-none">
              <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                Client History
              </AccordionTrigger>
              <AccordionContent className="space-y-2 pt-2">
                {["New Clients", "Experienced (5+ hires)", "Top Rated"].map((type) => (
                  <div key={type} className="flex items-center gap-2">
                    <Checkbox id={type} />
                    <label htmlFor={type} className="text-sm text-muted-foreground">
                      {type}
                    </label>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="payment" className="border-none">
              <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
                Payment Type
              </AccordionTrigger>
              <AccordionContent className="space-y-2 pt-2">
                {["Fixed Price", "Hourly", "Payment Verified Only"].map((type) => (
                  <div key={type} className="flex items-center gap-2">
                    <Checkbox id={type} />
                    <label htmlFor={type} className="text-sm text-muted-foreground">
                      {type}
                    </label>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Button className="w-full mt-4">Apply Filters</Button>
        </div>
      </div>

      {/* Job Listings */}
      <div className="flex-1 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search jobs by skill, title, or keyword..."
            className="pl-12 h-12 bg-card"
          />
        </div>

        {/* Saved Searches */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground">Saved searches:</span>
          <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
            React Developer
          </Badge>
          <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
            UI/UX Design
          </Badge>
          <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
            + Add Alert
          </Button>
        </div>

        {/* Sort Options */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <Button
            variant={sortBy === "recent" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("recent")}
          >
            Recently Posted
          </Button>
          <Button
            variant={sortBy === "budget_high" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("budget_high")}
          >
            Budget: High to Low
          </Button>
          <Button
            variant={sortBy === "budget_low" ? "default" : "outline"}
            size="sm"
            onClick={() => setSortBy("budget_low")}
          >
            Budget: Low to High
          </Button>
        </div>

        {/* Job Cards */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Loading jobs...</div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No jobs available at the moment.</div>
          ) : (
            jobs.map((job) => (
            <div
              key={job.id}
              className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-md transition-all"
            >
              {/* Match Score & Tags */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                  <Target className="w-3.5 h-3.5" />
                  <span className="text-sm font-semibold">{job.matchScore}% MATCH</span>
                </div>
                {job.tags.map((tag) => (
                  <span key={tag}>{getTagBadge(tag)}</span>
                ))}
              </div>

              {/* Title & Description */}
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                {job.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {job.description}
              </p>

              {/* Budget & Duration */}
              <div className="flex items-center gap-4 text-sm mb-4">
                <span className="font-semibold text-foreground">
                  {formatINRRange(job.budget_min, job.budget_max)}
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">
                  {job.deadline_days ? `${job.deadline_days} days` : "Ongoing"}
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">{job.budget_type === "fixed" ? "Fixed Price" : "Hourly"}</span>
              </div>

              {/* Client Info */}
              <div className="flex items-center gap-3 mb-4 p-3 rounded-lg bg-secondary/30">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                  {job.client.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{job.client.name}</span>
                    {job.client.paymentVerified && (
                      <Shield className="w-4 h-4 text-accent" />
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-warning text-warning" />
                      <span>{job.client.rating}</span>
                      <span>({job.client.totalHires})</span>
                    </div>
                    <span>•</span>
                    <span>{job.client.totalHires} hires</span>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {(job.skills || []).map((skill: string) => (
                  <span
                    key={skill}
                    className="px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Posted {formatTimeAgo(job.created_at)}
                  </span>
                  <span>•</span>
                  <span>{job.proposals} proposals</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleSave(job.id)}
                    className={savedJobs.includes(job.id) ? "text-primary" : ""}
                  >
                    <Heart className={`w-5 h-5 ${savedJobs.includes(job.id) ? "fill-primary" : ""}`} />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <ThumbsDown className="w-5 h-5" />
                  </Button>
                  <Button>Quick Apply</Button>
                </div>
              </div>
            </div>
            ))
          )}
        </div>

        <Button variant="outline" className="w-full">
          Load More Jobs
        </Button>
      </div>
    </div>
  );
};

export default FindWorkTab;
