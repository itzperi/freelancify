import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Sparkles, Zap, Crown } from "lucide-react";

interface ExperienceLevelStepProps {
  value: "beginner" | "intermediate" | "expert" | "";
  onChange: (level: "beginner" | "intermediate" | "expert") => void;
}

export const ExperienceLevelStep = ({ value, onChange }: ExperienceLevelStepProps) => {
  const levels = [
    {
      id: "beginner",
      title: "Beginner",
      description: "I'm new to freelancing or have less than 1 year of experience",
      icon: Sparkles,
      features: ["Step-by-step guidance", "AI-powered suggestions", "Learning resources"],
    },
    {
      id: "intermediate",
      title: "Intermediate",
      description: "I have 1-3 years of freelancing experience",
      icon: Zap,
      features: ["Balanced UI", "Optional guidance", "Standard features"],
    },
    {
      id: "expert",
      title: "Expert",
      description: "I have 3+ years of experience and established reputation",
      icon: Crown,
      features: ["Advanced tools", "Portfolio showcase", "Premium eligibility"],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground mb-2">
          What's your experience level?
        </h1>
        <p className="text-muted-foreground">
          This helps us customize your experience on Freelancify
        </p>
      </div>

      <RadioGroup
        value={value}
        onValueChange={(v) => onChange(v as "beginner" | "intermediate" | "expert")}
        className="grid gap-4"
      >
        {levels.map((level) => {
          const Icon = level.icon;
          return (
            <Label
              key={level.id}
              htmlFor={level.id}
              className={`flex items-start gap-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                value === level.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <RadioGroupItem value={level.id} id={level.id} className="mt-1" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={`w-5 h-5 ${value === level.id ? "text-primary" : "text-muted-foreground"}`} />
                  <span className="font-display font-semibold text-foreground">
                    {level.title}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {level.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {level.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </Label>
          );
        })}
      </RadioGroup>
    </div>
  );
};
