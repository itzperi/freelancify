import { Search, FileText, Handshake, CreditCard, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HowItWorksSection = () => {
  const clientSteps = [
    {
      step: "01",
      icon: FileText,
      title: "Post Your Project",
      description: "Describe what you need. Our structured form ensures clarity and attracts the right talent.",
    },
    {
      step: "02",
      icon: Search,
      title: "Review Proposals",
      description: "Compare freelancers side-by-side. Check ratings, portfolios, and chat before hiring.",
    },
    {
      step: "03",
      icon: Handshake,
      title: "Hire & Collaborate",
      description: "Work together with milestone tracking, real-time chat, and file sharing.",
    },
    {
      step: "04",
      icon: CreditCard,
      title: "Pay Securely",
      description: "Release payment when satisfied. Funds protected in escrow throughout.",
    },
  ];

  const freelancerSteps = [
    {
      step: "01",
      icon: FileText,
      title: "Create Your Profile",
      description: "Showcase your skills, portfolio, and experience. Get AI-powered suggestions for optimization.",
    },
    {
      step: "02",
      icon: Search,
      title: "Find Perfect Jobs",
      description: "Browse personalized recommendations or search. Beginners get priority visibility.",
    },
    {
      step: "03",
      icon: Handshake,
      title: "Submit Proposals",
      description: "Send compelling proposals with our template library. Track all applications in one place.",
    },
    {
      step: "04",
      icon: CreditCard,
      title: "Get Paid Fast",
      description: "Receive payments directly to your bank. Instant withdrawals for verified users.",
    },
  ];

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Simple, transparent process
          </h2>
          <p className="text-muted-foreground text-lg">
            Whether you're hiring or looking for work, get started in minutes.
          </p>
        </div>

        {/* Two Columns */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* For Clients */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">C</span>
              </div>
              <h3 className="text-xl font-display font-bold text-foreground">For Clients</h3>
            </div>
            
            <div className="space-y-6">
              {clientSteps.map((item, index) => (
                <div key={item.step} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-xl bg-card border border-border group-hover:border-primary/30 flex items-center justify-center transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    {index < clientSteps.length - 1 && (
                      <div className="w-0.5 h-full bg-border group-hover:bg-primary/30 transition-colors mt-2" />
                    )}
                  </div>
                  <div className="pb-6">
                    <span className="text-xs font-medium text-primary mb-1 block">Step {item.step}</span>
                    <h4 className="text-lg font-display font-semibold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="hero" size="lg" className="mt-6" asChild>
              <Link to="/signup?role=client">
                Start Hiring
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* For Freelancers */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold">F</span>
              </div>
              <h3 className="text-xl font-display font-bold text-foreground">For Freelancers</h3>
            </div>
            
            <div className="space-y-6">
              {freelancerSteps.map((item, index) => (
                <div key={item.step} className="flex gap-4 group">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-xl bg-card border border-border group-hover:border-accent/30 flex items-center justify-center transition-colors">
                      <item.icon className="w-5 h-5 text-accent" />
                    </div>
                    {index < freelancerSteps.length - 1 && (
                      <div className="w-0.5 h-full bg-border group-hover:bg-accent/30 transition-colors mt-2" />
                    )}
                  </div>
                  <div className="pb-6">
                    <span className="text-xs font-medium text-accent mb-1 block">Step {item.step}</span>
                    <h4 className="text-lg font-display font-semibold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="accent" size="lg" className="mt-6" asChild>
              <Link to="/signup?role=freelancer">
                Find Work
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
