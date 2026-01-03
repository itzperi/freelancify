import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ExperienceLevelStep } from "./steps/ExperienceLevelStep";
import { SkillsStep } from "./steps/SkillsStep";
import { ProfileDetailsStep } from "./steps/ProfileDetailsStep";
import { AvailabilityStep } from "./steps/AvailabilityStep";
import { 
  Briefcase, 
  ArrowLeft, 
  ArrowRight, 
  Loader2,
  Check 
} from "lucide-react";

interface FreelancerOnboardingProps {
  profile: any;
}

export const FreelancerOnboarding = ({ profile }: FreelancerOnboardingProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    experienceLevel: "" as "beginner" | "intermediate" | "expert" | "",
    skills: [] as string[],
    title: "",
    bio: "",
    hourlyRate: "",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    isAvailable: true,
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const stepTitles = [
    "Experience Level",
    "Your Skills",
    "Profile Details",
    "Availability",
  ];

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.experienceLevel !== "";
      case 2:
        return formData.skills.length >= 1;
      case 3:
        return formData.title.trim() !== "" && formData.bio.trim() !== "";
      case 4:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = async () => {
    if (!formData.experienceLevel) return;
    
    setIsLoading(true);
    
    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          experience_level: formData.experienceLevel as "beginner" | "intermediate" | "expert",
          skills: formData.skills,
          title: formData.title,
          bio: formData.bio,
          hourly_rate: formData.hourlyRate ? parseFloat(formData.hourlyRate) : null,
          timezone: formData.timezone,
          is_available: formData.isAvailable,
          onboarding_completed: true,
          verification_level: "email",
        })
        .eq("id", profile.id);

      if (error) throw error;

      toast({
        title: "Profile setup complete!",
        description: "Welcome to Freelancify. Start exploring opportunities!",
      });

      navigate("/dashboard");
    } catch (error: any) {
      toast({
        title: "Error saving profile",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-display font-bold text-foreground">
                Freelancify
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              Step {step} of {totalSteps}
            </div>
          </div>
        </div>
      </header>

      {/* Progress */}
      <div className="container max-w-4xl mx-auto px-4 py-6">
        <Progress value={progress} className="h-2" />
        <div className="flex justify-between mt-2">
          {stepTitles.map((title, index) => (
            <div
              key={title}
              className={`text-xs ${
                index + 1 <= step ? "text-primary font-medium" : "text-muted-foreground"
              }`}
            >
              {index + 1 === step ? title : ""}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="container max-w-2xl mx-auto px-4 py-8">
        <div className="animate-fade-up">
          {step === 1 && (
            <ExperienceLevelStep
              value={formData.experienceLevel}
              onChange={(level) => setFormData({ ...formData, experienceLevel: level })}
            />
          )}

          {step === 2 && (
            <SkillsStep
              skills={formData.skills}
              onChange={(skills) => setFormData({ ...formData, skills })}
              experienceLevel={formData.experienceLevel}
            />
          )}

          {step === 3 && (
            <ProfileDetailsStep
              title={formData.title}
              bio={formData.bio}
              hourlyRate={formData.hourlyRate}
              onTitleChange={(title) => setFormData({ ...formData, title })}
              onBioChange={(bio) => setFormData({ ...formData, bio })}
              onRateChange={(rate) => setFormData({ ...formData, hourlyRate: rate })}
              experienceLevel={formData.experienceLevel}
            />
          )}

          {step === 4 && (
            <AvailabilityStep
              timezone={formData.timezone}
              isAvailable={formData.isAvailable}
              onTimezoneChange={(tz) => setFormData({ ...formData, timezone: tz })}
              onAvailabilityChange={(avail) => setFormData({ ...formData, isAvailable: avail })}
            />
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-12">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>

          {step < totalSteps ? (
            <Button
              variant="hero"
              onClick={handleNext}
              disabled={!canProceed()}
              className="gap-2"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              variant="hero"
              onClick={handleComplete}
              disabled={isLoading}
              className="gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Complete Setup
                </>
              )}
            </Button>
          )}
        </div>
      </main>
    </div>
  );
};
