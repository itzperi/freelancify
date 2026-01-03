import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Play,
  Clock,
  Star,
  Award,
  Users,
  Video,
  FileText,
  MessageSquare,
  ChevronRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  duration: string;
  progress: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  rating: number;
  students: number;
  completed?: boolean;
}

const freeCourses: Course[] = [
  {
    id: "1",
    title: "Writing Winning Proposals",
    duration: "30 min",
    progress: 60,
    difficulty: "beginner",
    rating: 4.9,
    students: 12500,
  },
  {
    id: "2",
    title: "Client Communication Mastery",
    duration: "45 min",
    progress: 0,
    difficulty: "beginner",
    rating: 4.8,
    students: 8900,
  },
  {
    id: "3",
    title: "Pricing Your Services",
    duration: "20 min",
    progress: 100,
    difficulty: "beginner",
    rating: 4.7,
    students: 15200,
    completed: true,
  },
  {
    id: "4",
    title: "Building Your Portfolio",
    duration: "35 min",
    progress: 25,
    difficulty: "beginner",
    rating: 4.8,
    students: 9800,
  },
];

interface Mentor {
  id: string;
  name: string;
  title: string;
  rating: number;
  reviews: number;
  hourlyRate: number;
  skills: string[];
  available: boolean;
}

const mentors: Mentor[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "Top Rated Full Stack Developer",
    rating: 5.0,
    reviews: 156,
    hourlyRate: 75,
    skills: ["Career Guidance", "Portfolio Review", "Interview Prep"],
    available: true,
  },
  {
    id: "2",
    name: "Michael Torres",
    title: "Senior UI/UX Designer",
    rating: 4.9,
    reviews: 89,
    hourlyRate: 60,
    skills: ["Design Systems", "Portfolio Building", "Client Relations"],
    available: true,
  },
  {
    id: "3",
    name: "Emily Johnson",
    title: "Freelance Business Coach",
    rating: 4.8,
    reviews: 234,
    hourlyRate: 100,
    skills: ["Business Strategy", "Pricing", "Scaling"],
    available: false,
  },
];

const resources = [
  { id: "1", title: "Proposal Templates", type: "Template", downloads: 8500 },
  { id: "2", title: "Contract Templates", type: "Template", downloads: 12300 },
  { id: "3", title: "Invoice Templates", type: "Template", downloads: 6700 },
  { id: "4", title: "Communication Scripts", type: "Guide", downloads: 4200 },
];

const getDifficultyBadge = (difficulty: Course["difficulty"]) => {
  switch (difficulty) {
    case "beginner":
      return <Badge className="bg-accent/10 text-accent border-accent/20">Beginner</Badge>;
    case "intermediate":
      return <Badge className="bg-primary/10 text-primary border-primary/20">Intermediate</Badge>;
    case "advanced":
      return <Badge className="bg-purple-500/10 text-purple-600 border-purple-500/20">Advanced</Badge>;
  }
};

const LearningHubTab = () => {
  const [activeTab, setActiveTab] = useState("courses");

  const completedCourses = freeCourses.filter(c => c.completed).length;
  const inProgressCourses = freeCourses.filter(c => c.progress > 0 && !c.completed).length;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 border border-primary/20">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <Badge className="bg-primary/20 text-primary border-0">Beginner Priority</Badge>
            </div>
            <h2 className="text-2xl font-display font-bold text-foreground mb-2">
              Welcome to the Learning Hub
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Free resources and courses to help you succeed as a freelancer. From writing proposals to managing clients, we've got you covered.
            </p>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-3xl font-display font-bold text-foreground">{completedCourses}/{freeCourses.length}</p>
            <p className="text-sm text-muted-foreground">Courses Completed</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="courses" className="gap-2">
            <BookOpen className="w-4 h-4" />
            Courses
          </TabsTrigger>
          <TabsTrigger value="mentors" className="gap-2">
            <Users className="w-4 h-4" />
            Mentors
          </TabsTrigger>
          <TabsTrigger value="resources" className="gap-2">
            <FileText className="w-4 h-4" />
            Resources
          </TabsTrigger>
        </TabsList>

        {/* Courses Tab */}
        <TabsContent value="courses" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-4">
            {freeCourses.map((course) => (
              <div
                key={course.id}
                className={`p-5 rounded-2xl bg-card border transition-all hover:shadow-md ${
                  course.completed ? "border-accent/30" : "border-border/50"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getDifficultyBadge(course.difficulty)}
                    {course.completed && (
                      <Badge className="bg-accent/10 text-accent border-accent/20 gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Completed
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-warning">
                    <Star className="w-4 h-4 fill-warning" />
                    <span className="text-sm font-medium">{course.rating}</span>
                  </div>
                </div>

                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {course.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {course.students.toLocaleString()} students
                  </span>
                </div>

                {course.progress > 0 && !course.completed && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium text-foreground">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                )}

                <Button
                  className="w-full gap-2"
                  variant={course.completed ? "outline" : "default"}
                >
                  {course.completed ? (
                    <>Review Course</>
                  ) : course.progress > 0 ? (
                    <>
                      <Play className="w-4 h-4" />
                      Continue
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Start Course
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Mentors Tab */}
        <TabsContent value="mentors" className="mt-6">
          <div className="grid lg:grid-cols-3 gap-4">
            {mentors.map((mentor) => (
              <div
                key={mentor.id}
                className="p-5 rounded-2xl bg-card border border-border/50 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-lg">
                    {mentor.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-semibold text-foreground">{mentor.name}</h3>
                      {mentor.available ? (
                        <span className="w-2 h-2 rounded-full bg-accent"></span>
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-muted-foreground"></span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{mentor.title}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1 text-warning">
                    <Star className="w-4 h-4 fill-warning" />
                    <span className="text-sm font-medium">{mentor.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">({mentor.reviews} reviews)</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {mentor.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div>
                    <span className="text-lg font-display font-bold text-foreground">${mentor.hourlyRate}</span>
                    <span className="text-sm text-muted-foreground">/hour</span>
                  </div>
                  <Button size="sm" disabled={!mentor.available}>
                    {mentor.available ? "Book Session" : "Unavailable"}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-secondary/30 text-center">
            <p className="text-muted-foreground">
              Want to become a mentor?{" "}
              <Button variant="link" className="px-0">Apply here</Button>
            </p>
          </div>
        </TabsContent>

        {/* Resources Tab */}
        <TabsContent value="resources" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-4">
            {resources.map((resource) => (
              <div
                key={resource.id}
                className="flex items-center justify-between p-5 rounded-2xl bg-card border border-border/50 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{resource.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Badge variant="secondary">{resource.type}</Badge>
                      <span>•</span>
                      <span>{resource.downloads.toLocaleString()} downloads</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Download
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            ))}
          </div>

          {/* Additional Resources */}
          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
              <Video className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-display font-semibold text-foreground mb-2">Video Tutorials</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Step-by-step video guides on platform features and best practices.
              </p>
              <Button variant="outline" size="sm">
                Browse Videos
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/20">
              <MessageSquare className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-display font-semibold text-foreground mb-2">Community Forum</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Connect with other freelancers, share tips, and ask questions.
              </p>
              <Button variant="outline" size="sm">
                Join Discussion
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default LearningHubTab;
