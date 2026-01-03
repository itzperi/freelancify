import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import CTASection from "@/components/home/CTASection";
import { Shield, Zap, Award, Lock, Globe, Clock } from "lucide-react";

const HowItWorks = () => {
  const trustFeatures = [
    {
      icon: Shield,
      title: "Escrow Protection",
      description: "Funds are held securely until work is approved. No payment without delivery.",
    },
    {
      icon: Lock,
      title: "ID Verification",
      description: "Every freelancer and client can verify their identity for added trust.",
    },
    {
      icon: Award,
      title: "Quality Guarantee",
      description: "Skill tests and verified portfolios ensure you're working with the best.",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Our support team is always available to help resolve any issues.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Access talent from 150+ countries with secure international payments.",
    },
    {
      icon: Zap,
      title: "AI-Powered Matching",
      description: "Smart algorithms connect you with the perfect opportunities instantly.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24">
        {/* Hero */}
        <section className="py-16 gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              How It Works
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
              Simple, Secure, Successful
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you're hiring talent or looking for work, Freelancify makes the 
              process transparent, secure, and successful for everyone.
            </p>
          </div>
        </section>

        <HowItWorksSection />

        {/* Trust & Safety */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                Trust & Safety
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
                Built for peace of mind
              </h2>
              <p className="text-muted-foreground text-lg">
                Every feature is designed with trust and safety at its core, 
                so you can focus on what matters: great work.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trustFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="p-6 rounded-2xl bg-card border border-border/50 hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-accent" />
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

        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default HowItWorks;
