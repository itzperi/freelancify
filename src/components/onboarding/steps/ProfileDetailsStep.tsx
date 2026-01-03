import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { DollarSign, Lightbulb, Sparkles } from "lucide-react";

interface ProfileDetailsStepProps {
  title: string;
  bio: string;
  hourlyRate: string;
  onTitleChange: (title: string) => void;
  onBioChange: (bio: string) => void;
  onRateChange: (rate: string) => void;
  experienceLevel: string;
}

const TITLE_SUGGESTIONS = [
  "Full Stack Developer",
  "UI/UX Designer",
  "Content Writer",
  "Digital Marketing Specialist",
  "Virtual Assistant",
  "Graphic Designer",
  "Video Editor",
  "Data Analyst",
];

const RATE_SUGGESTIONS: Record<string, { min: number; max: number }> = {
  beginner: { min: 10, max: 30 },
  intermediate: { min: 25, max: 75 },
  expert: { min: 50, max: 150 },
};

export const ProfileDetailsStep = ({
  title,
  bio,
  hourlyRate,
  onTitleChange,
  onBioChange,
  onRateChange,
  experienceLevel,
}: ProfileDetailsStepProps) => {
  const rateRange = RATE_SUGGESTIONS[experienceLevel] || RATE_SUGGESTIONS.intermediate;

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground mb-2">
          Tell clients about yourself
        </h1>
        <p className="text-muted-foreground">
          A great profile helps you stand out and win more projects
        </p>
      </div>

      {/* Professional Title */}
      <div className="space-y-2">
        <Label htmlFor="title">Professional Title</Label>
        <Input
          id="title"
          placeholder="e.g., Full Stack Developer specializing in React"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          maxLength={100}
        />
        <div className="flex flex-wrap gap-2 mt-2">
          {TITLE_SUGGESTIONS.slice(0, 4).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => onTitleChange(suggestion)}
              className="text-xs px-2 py-1 rounded-full border border-border hover:border-primary hover:bg-primary/5 text-muted-foreground hover:text-foreground transition-all"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Bio */}
      <div className="space-y-2">
        <Label htmlFor="bio">Professional Overview</Label>
        <Textarea
          id="bio"
          placeholder="Describe your experience, expertise, and what makes you unique..."
          value={bio}
          onChange={(e) => onBioChange(e.target.value)}
          className="min-h-[150px] resize-none"
          maxLength={2000}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Minimum 50 characters recommended</span>
          <span>{bio.length}/2000</span>
        </div>
      </div>

      {/* AI Bio Suggestion for beginners */}
      {experienceLevel === "beginner" && bio.length < 50 && (
        <div className="flex items-start gap-2 p-4 rounded-lg bg-primary/5 border border-primary/20">
          <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">Need help?</p>
            <p className="text-sm text-muted-foreground">
              Try starting with: "I am a [your profession] with expertise in [skills]. 
              I help clients achieve [result] by [method]."
            </p>
          </div>
        </div>
      )}

      {/* Hourly Rate */}
      <div className="space-y-2">
        <Label htmlFor="rate">Hourly Rate (USD) - Optional</Label>
        <div className="relative">
          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            id="rate"
            type="number"
            placeholder="0.00"
            value={hourlyRate}
            onChange={(e) => onRateChange(e.target.value)}
            className="pl-10"
            min="0"
            step="0.01"
          />
        </div>
        
        <div className="flex items-start gap-2 p-3 rounded-lg bg-secondary">
          <Lightbulb className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground">
            Based on your experience level, we suggest ${rateRange.min} - ${rateRange.max}/hr. 
            You can always adjust this later.
          </p>
        </div>
      </div>
    </div>
  );
};
