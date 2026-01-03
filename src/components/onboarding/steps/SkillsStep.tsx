import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, X, Lightbulb } from "lucide-react";

interface SkillsStepProps {
  skills: string[];
  onChange: (skills: string[]) => void;
  experienceLevel: string;
}

const POPULAR_SKILLS = [
  "JavaScript", "TypeScript", "React", "Node.js", "Python",
  "UI/UX Design", "Figma", "Adobe Photoshop", "Graphic Design",
  "Content Writing", "Copywriting", "SEO", "Digital Marketing",
  "WordPress", "Shopify", "E-commerce", "Video Editing",
  "Data Analysis", "Excel", "SQL", "Machine Learning",
  "Mobile App Development", "iOS", "Android", "Flutter",
  "Project Management", "Virtual Assistant", "Customer Support",
];

export const SkillsStep = ({ skills, onChange, experienceLevel }: SkillsStepProps) => {
  const [search, setSearch] = useState("");
  const [customSkill, setCustomSkill] = useState("");

  const filteredSkills = POPULAR_SKILLS.filter(
    (skill) =>
      skill.toLowerCase().includes(search.toLowerCase()) &&
      !skills.includes(skill)
  );

  const addSkill = (skill: string) => {
    if (!skills.includes(skill) && skills.length < 15) {
      onChange([...skills, skill]);
    }
  };

  const removeSkill = (skill: string) => {
    onChange(skills.filter((s) => s !== skill));
  };

  const handleAddCustom = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && customSkill.trim()) {
      e.preventDefault();
      addSkill(customSkill.trim());
      setCustomSkill("");
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground mb-2">
          What are your skills?
        </h1>
        <p className="text-muted-foreground">
          Select up to 15 skills that best describe your expertise
        </p>
      </div>

      {/* Selected Skills */}
      {skills.length > 0 && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Selected Skills ({skills.length}/15)
          </label>
          <div className="flex flex-wrap gap-2 p-4 rounded-lg border border-border bg-card">
            {skills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="gap-1 pr-1 text-sm"
              >
                {skill}
                <button
                  onClick={() => removeSkill(skill)}
                  className="ml-1 p-0.5 rounded-full hover:bg-muted-foreground/20"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Search/Add */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">
          Search or add skills
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Type to search or add custom skill..."
            value={search || customSkill}
            onChange={(e) => {
              setSearch(e.target.value);
              setCustomSkill(e.target.value);
            }}
            onKeyDown={handleAddCustom}
            className="pl-10"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Press Enter to add a custom skill
        </p>
      </div>

      {/* Suggestions */}
      {experienceLevel === "beginner" && skills.length === 0 && (
        <div className="flex items-start gap-2 p-4 rounded-lg bg-primary/5 border border-primary/20">
          <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">Pro Tip</p>
            <p className="text-sm text-muted-foreground">
              Start with 3-5 core skills you're most confident in. You can always add more later!
            </p>
          </div>
        </div>
      )}

      {/* Popular Skills */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">
          Popular Skills
        </label>
        <div className="flex flex-wrap gap-2">
          {filteredSkills.slice(0, 20).map((skill) => (
            <button
              key={skill}
              onClick={() => addSkill(skill)}
              disabled={skills.length >= 15}
              className={`px-3 py-1.5 rounded-full border text-sm transition-all ${
                skills.length >= 15
                  ? "border-border text-muted-foreground cursor-not-allowed opacity-50"
                  : "border-border hover:border-primary hover:bg-primary/5 text-foreground"
              }`}
            >
              + {skill}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
