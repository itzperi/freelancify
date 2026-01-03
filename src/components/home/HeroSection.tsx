import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Shield, Users, TrendingUp } from "lucide-react";

const HeroSection = () => {
  const stats = [
    { icon: Users, value: "2M+", label: "Freelancers" },
    { icon: TrendingUp, value: "$500M+", label: "Paid Out" },
    { icon: Shield, value: "99.9%", label: "Secure Payments" },
  ];

  return (
    <section className="relative min-h-screen gradient-hero pt-24 pb-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/3 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse-soft" />
            <span className="text-sm font-medium text-primary">
              Trusted by 50,000+ businesses worldwide
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 leading-tight animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Where talent meets{" "}
            <span className="text-gradient">opportunity</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Connect with world-class freelancers, manage projects seamlessly, 
            and scale your business with confidence. Protected payments. 
            Verified talent. Zero hassle.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Button variant="hero" size="xl" asChild>
              <Link to="/signup">
                Start Hiring
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button variant="glass" size="xl" asChild>
              <Link to="/browse-jobs">
                <Play className="w-5 h-5" />
                Find Work
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 mb-16 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-xl font-display font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Hero Image/Cards Preview */}
          <div className="relative max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: "0.5s" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-border/50 bg-card">
              {/* Browser mockup header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-error/50" />
                  <div className="w-3 h-3 rounded-full bg-warning/50" />
                  <div className="w-3 h-3 rounded-full bg-success/50" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="h-6 bg-background rounded-md flex items-center justify-center">
                    <span className="text-xs text-muted-foreground">freelancify.com/dashboard</span>
                  </div>
                </div>
              </div>
              
              {/* Dashboard preview content */}
              <div className="p-6 bg-gradient-to-b from-background to-secondary/20">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {[
                    { label: "Active Projects", value: "12", change: "+3 this week" },
                    { label: "Total Earnings", value: "$24,850", change: "+12% growth" },
                    { label: "Success Rate", value: "98%", change: "Top rated" },
                  ].map((item) => (
                    <div key={item.label} className="p-4 rounded-xl bg-card border border-border/50">
                      <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                      <p className="text-lg font-display font-bold text-foreground">{item.value}</p>
                      <p className="text-xs text-accent">{item.change}</p>
                    </div>
                  ))}
                </div>
                <div className="h-32 rounded-xl bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 flex items-center justify-center">
                  <p className="text-muted-foreground text-sm">Your personalized dashboard awaits...</p>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <div className="absolute -left-8 top-1/3 animate-float hidden lg:block" style={{ animationDelay: "0.5s" }}>
              <div className="p-4 rounded-xl bg-card shadow-lg border border-border/50 w-48">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-foreground">Payment Protected</span>
                </div>
                <p className="text-xs text-muted-foreground">Funds held securely in escrow</p>
              </div>
            </div>

            <div className="absolute -right-8 top-1/4 animate-float hidden lg:block" style={{ animationDelay: "1s" }}>
              <div className="p-4 rounded-xl bg-card shadow-lg border border-border/50 w-52">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center text-xs font-medium text-primary"
                      >
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">+2.3k online</span>
                </div>
                <p className="text-sm font-medium text-foreground">Active Freelancers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
