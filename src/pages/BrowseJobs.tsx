import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JobCard, { Job } from "@/components/jobs/JobCard";
import JobFilters from "@/components/jobs/JobFilters";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Grid3X3, List, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { formatINR } from "@/lib/currency";

const BrowseJobs = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [sortBy, setSortBy] = useState("newest");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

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
        .eq("status", "open");

      // Apply sorting
      if (sortBy === "newest") {
        query = query.order("created_at", { ascending: false });
      } else if (sortBy === "budget-high") {
        query = query.order("budget_max", { ascending: false });
      } else if (sortBy === "budget-low") {
        query = query.order("budget_min", { ascending: true });
      } else if (sortBy === "proposals") {
        // This would require a join or subquery - simplified for now
        query = query.order("created_at", { ascending: false });
      }

      const { data, error } = await query;

      if (error) {
        console.error("Error loading jobs:", error);
      } else {
        // Transform data to Job format
        const jobsWithProposals = await Promise.all(
          (data || []).map(async (job: any) => {
            const { count } = await supabase
              .from("job_proposals")
              .select("*", { count: "exact", head: true })
              .eq("job_id", job.id);

            const formatTimeAgo = (date: string) => {
              const now = new Date();
              const posted = new Date(date);
              const diffInSeconds = Math.floor((now.getTime() - posted.getTime()) / 1000);
              
              if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
              if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
              if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
              return `${Math.floor(diffInSeconds / 86400)} days ago`;
            };

            return {
              id: job.id,
              title: job.title,
              description: job.description,
              budget: {
                min: job.budget_min,
                max: job.budget_max,
                type: job.budget_type,
              },
              category: job.category,
              subcategory: job.subcategory || "",
              skills: job.skills || [],
              postedAt: formatTimeAgo(job.created_at),
              deadline: job.deadline_days ? `${job.deadline_days} days` : "Ongoing",
              proposals: count || 0,
              client: {
                name: job.profiles?.company_name || 
                      `${job.profiles?.first_name || ""} ${job.profiles?.last_name || ""}`.trim() ||
                      "Unknown Client",
                rating: job.profiles?.job_success_rate ? (job.profiles.job_success_rate / 20) : 4.5,
                totalSpent: job.profiles?.total_spent ? formatINR(job.profiles.total_spent) : "₹0",
                verified: true,
                location: "India",
              },
              experienceLevel: job.experience_level || "intermediate",
            } as Job;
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              Find Your Next Project
            </h1>
            <p className="text-muted-foreground">
              Discover opportunities that match your skills. 4,521 jobs available.
            </p>
          </div>

          {/* Beginner Boost Banner */}
          <div className="mb-8 p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                New to Freelancify? You're boosted!
              </p>
              <p className="text-xs text-muted-foreground">
                As a new freelancer, your proposals get priority visibility for 90 days. Make the most of it!
              </p>
            </div>
            <Button variant="accent" size="sm" className="shrink-0">
              Learn More
            </Button>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-72 shrink-0">
              <JobFilters />
            </aside>

            {/* Jobs List */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                <Tabs defaultValue="all" className="w-auto">
                  <TabsList>
                    <TabsTrigger value="all">All Jobs</TabsTrigger>
                    <TabsTrigger value="saved">Saved</TabsTrigger>
                    <TabsTrigger value="applied">Applied</TabsTrigger>
                  </TabsList>
                </Tabs>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground hidden sm:inline">Sort by:</span>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">Newest First</SelectItem>
                        <SelectItem value="budget-high">Budget: High to Low</SelectItem>
                        <SelectItem value="budget-low">Budget: Low to High</SelectItem>
                        <SelectItem value="proposals">Least Proposals</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="hidden sm:flex items-center gap-1 border border-border rounded-lg p-1">
                    <Button
                      variant={viewMode === "list" ? "secondary" : "ghost"}
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === "grid" ? "secondary" : "ghost"}
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Jobs Grid/List */}
              <div className={`${viewMode === "grid" ? "grid md:grid-cols-2 gap-4" : "space-y-4"}`}>
                {loading ? (
                  <div className="text-center py-8 text-muted-foreground">Loading jobs...</div>
                ) : jobs.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">No jobs available at the moment.</div>
                ) : (
                  jobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))
                )}
              </div>

              {/* Load More */}
              <div className="mt-8 text-center">
                <Button variant="outline" size="lg">
                  Load More Jobs
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BrowseJobs;
