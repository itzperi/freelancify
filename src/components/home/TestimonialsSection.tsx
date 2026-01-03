import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "As a complete beginner, I was scared of getting scammed. Freelancify's escrow system gave me confidence, and I landed my first $500 project within two weeks!",
      author: "Sarah Chen",
      role: "UI/UX Designer",
      avatar: "SC",
      rating: 5,
      earned: "$12,400",
      badge: "Beginner Success",
    },
    {
      quote: "The quality of freelancers here is exceptional. We've built our entire product team using Freelancify. The verification process really works.",
      author: "Marcus Johnson",
      role: "Startup Founder",
      avatar: "MJ",
      rating: 5,
      spent: "$85,000",
      badge: "Enterprise Client",
    },
    {
      quote: "After 3 years on other platforms, switching to Freelancify was a game changer. Better clients, fair pricing, and I finally feel protected.",
      author: "Elena Rodriguez",
      role: "Full Stack Developer",
      avatar: "ER",
      rating: 5,
      earned: "$156,000",
      badge: "Top Rated",
    },
    {
      quote: "The milestone-based payment system is brilliant. No more chasing invoices or worrying about scope creep. Everything is transparent.",
      author: "David Kim",
      role: "Content Strategist",
      avatar: "DK",
      rating: 5,
      earned: "$34,200",
      badge: "Rising Star",
    },
    {
      quote: "We hired 15 freelancers for our rebranding project. The team management tools made coordination seamless. Couldn't have done it elsewhere.",
      author: "Amanda Foster",
      role: "Marketing Director",
      avatar: "AF",
      rating: 5,
      spent: "$42,000",
      badge: "Team Hirer",
    },
    {
      quote: "The AI-powered job matching is scary accurate. I stopped browsing and just wait for perfect opportunities to come to me now.",
      author: "James Wright",
      role: "Data Scientist",
      avatar: "JW",
      rating: 5,
      earned: "$78,500",
      badge: "Expert Level",
    },
  ];

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Trusted by thousands
          </h2>
          <p className="text-muted-foreground text-lg">
            Real stories from real people who found success on our platform.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="p-6 rounded-2xl bg-card border border-border/50 hover:shadow-lg transition-all duration-300 flex flex-col"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote icon */}
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Quote className="w-5 h-5 text-primary" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground mb-6 flex-1">"{testimonial.quote}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                  {testimonial.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-display font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-1 rounded-md bg-accent/10 text-accent text-xs font-medium mb-1">
                    {testimonial.badge}
                  </span>
                  <p className="text-sm font-medium text-foreground">
                    {testimonial.earned || testimonial.spent}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
