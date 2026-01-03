import { 
  Shield, 
  Zap, 
  Users, 
  Award, 
  MessageSquare, 
  TrendingUp,
  Lock,
  Globe
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure Escrow Payments",
      description: "Funds are protected until work is approved. No payment without delivery, no work without security.",
      color: "primary",
    },
    {
      icon: Award,
      title: "Verified Talent",
      description: "Every freelancer goes through our verification process. ID verified, skill tested, portfolio reviewed.",
      color: "accent",
    },
    {
      icon: Zap,
      title: "Beginner Friendly",
      description: "New to freelancing? Our guided onboarding and AI assistant helps you land your first job fast.",
      color: "warning",
    },
    {
      icon: Users,
      title: "Enterprise Ready",
      description: "From solo projects to team collaborations. Scale your hiring with dedicated account management.",
      color: "primary",
    },
    {
      icon: MessageSquare,
      title: "Real-time Collaboration",
      description: "Built-in chat, file sharing, and milestone tracking. Everything you need in one place.",
      color: "accent",
    },
    {
      icon: TrendingUp,
      title: "Smart Matching",
      description: "AI-powered recommendations connect you with the right talent or projects instantly.",
      color: "warning",
    },
    {
      icon: Lock,
      title: "Trust Score System",
      description: "Transparent ratings and reviews. Build your reputation with every successful project.",
      color: "primary",
    },
    {
      icon: Globe,
      title: "Global Talent Pool",
      description: "Access 2M+ freelancers from 150+ countries. Find the perfect match regardless of timezone.",
      color: "accent",
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return "bg-primary/10 text-primary";
      case "accent":
        return "bg-accent/10 text-accent";
      case "warning":
        return "bg-warning/10 text-warning";
      default:
        return "bg-primary/10 text-primary";
    }
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Platform Features
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-muted-foreground text-lg">
            A complete platform designed for both beginners and professionals. 
            Built with trust and security at its core.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl ${getColorClasses(feature.color)} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
