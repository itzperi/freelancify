import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  Briefcase, 
  ArrowLeft, 
  ArrowRight, 
  Loader2,
  Check,
  Building2,
  User,
  Users,
  Factory
} from "lucide-react";

interface ClientOnboardingProps {
  profile: any;
}

export const ClientOnboarding = ({ profile }: ClientOnboardingProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    accountType: "" as "individual" | "business" | "",
    companyName: "",
    companySize: "",
    industry: "",
  });

  const totalSteps = 2;
  const progress = (step / totalSteps) * 100;

  const companySizes = [
    { value: "1", label: "Just me" },
    { value: "2-10", label: "2-10 employees" },
    { value: "11-50", label: "11-50 employees" },
    { value: "51-200", label: "51-200 employees" },
    { value: "200+", label: "200+ employees" },
  ];

  const industries = [
    "Technology",
    "Healthcare",
    "Finance",
    "Education",
    "Marketing",
    "E-commerce",
    "Real Estate",
    "Manufacturing",
    "Media & Entertainment",
    "Other",
  ];

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.accountType !== "";
      case 2:
        if (formData.accountType === "business") {
          return formData.companyName.trim() !== "" && formData.companySize !== "";
        }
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
    setIsLoading(true);
    
    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          company_name: formData.accountType === "business" ? formData.companyName : null,
          company_size: formData.accountType === "business" ? formData.companySize : null,
          industry: formData.industry || null,
          onboarding_completed: true,
          verification_level: "email",
        })
        .eq("id", profile.id);

      if (error) throw error;

      toast({
        title: "Setup complete!",
        description: "Welcome to Freelancify. Start posting your first project!",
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
      </div>

      {/* Content */}
      <main className="container max-w-2xl mx-auto px-4 py-8">
        <div className="animate-fade-up">
          {/* Step 1: Account Type */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-display font-bold text-foreground mb-2">
                  Tell us about yourself
                </h1>
                <p className="text-muted-foreground">
                  Are you hiring as an individual or for a company?
                </p>
              </div>

              <RadioGroup
                value={formData.accountType}
                onValueChange={(value) => 
                  setFormData({ ...formData, accountType: value as "individual" | "business" })
                }
                className="grid gap-4"
              >
                <Label
                  htmlFor="individual"
                  className={`flex items-start gap-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    formData.accountType === "individual"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value="individual" id="individual" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-5 h-5 text-primary" />
                      <span className="font-display font-semibold text-foreground">
                        Individual
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      I'm hiring for personal projects or as a solo entrepreneur
                    </p>
                  </div>
                </Label>

                <Label
                  htmlFor="business"
                  className={`flex items-start gap-4 p-6 rounded-xl border-2 cursor-pointer transition-all ${
                    formData.accountType === "business"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <RadioGroupItem value="business" id="business" className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-5 h-5 text-accent" />
                      <span className="font-display font-semibold text-foreground">
                        Business
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      I'm hiring on behalf of a company or organization
                    </p>
                  </div>
                </Label>
              </RadioGroup>
            </div>
          )}

          {/* Step 2: Company Details (if business) or Preferences */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-display font-bold text-foreground mb-2">
                  {formData.accountType === "business" ? "Company Details" : "Almost done!"}
                </h1>
                <p className="text-muted-foreground">
                  {formData.accountType === "business"
                    ? "Tell us about your company"
                    : "Just a few more details to personalize your experience"}
                </p>
              </div>

              {formData.accountType === "business" && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="companyName"
                        placeholder="Acme Inc."
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Company Size</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {companySizes.map((size) => (
                        <button
                          key={size.value}
                          type="button"
                          onClick={() => setFormData({ ...formData, companySize: size.value })}
                          className={`p-3 rounded-lg border-2 text-sm transition-all ${
                            formData.companySize === size.value
                              ? "border-primary bg-primary/5 text-foreground"
                              : "border-border hover:border-primary/50 text-muted-foreground"
                          }`}
                        >
                          {size.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label>Industry (Optional)</Label>
                <div className="flex flex-wrap gap-2">
                  {industries.map((ind) => (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => 
                        setFormData({ 
                          ...formData, 
                          industry: formData.industry === ind ? "" : ind 
                        })
                      }
                      className={`px-4 py-2 rounded-full border text-sm transition-all ${
                        formData.industry === ind
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary/50 text-muted-foreground"
                      }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
              </div>
            </div>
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
              disabled={isLoading || !canProceed()}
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
                  Start Hiring
                </>
              )}
            </Button>
          )}
        </div>
      </main>
    </div>
  );
};
