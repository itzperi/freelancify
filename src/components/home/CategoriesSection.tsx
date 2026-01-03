import { Link } from "react-router-dom";
import { 
  Code, 
  Palette, 
  PenTool, 
  TrendingUp, 
  Video, 
  Headphones,
  Building2,
  BookOpen,
  ArrowRight
} from "lucide-react";

const CategoriesSection = () => {
  const categories = [
    {
      icon: Code,
      name: "Development",
      count: "12.5k+ jobs",
      subcategories: ["Web Dev", "Mobile Apps", "Backend", "WordPress"],
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      icon: Palette,
      name: "Design",
      count: "8.2k+ jobs",
      subcategories: ["UI/UX", "Logo", "Brand", "Illustration"],
      color: "bg-purple-500/10 text-purple-600",
    },
    {
      icon: PenTool,
      name: "Writing",
      count: "6.8k+ jobs",
      subcategories: ["Content", "Copywriting", "Technical", "Editing"],
      color: "bg-pink-500/10 text-pink-600",
    },
    {
      icon: TrendingUp,
      name: "Marketing",
      count: "5.4k+ jobs",
      subcategories: ["SEO", "Social Media", "Ads", "Email"],
      color: "bg-orange-500/10 text-orange-600",
    },
    {
      icon: Video,
      name: "Video & Animation",
      count: "4.1k+ jobs",
      subcategories: ["Editing", "Motion", "3D", "Explainer"],
      color: "bg-red-500/10 text-red-600",
    },
    {
      icon: Headphones,
      name: "Audio",
      count: "2.3k+ jobs",
      subcategories: ["Voice Over", "Music", "Podcast", "Mixing"],
      color: "bg-green-500/10 text-green-600",
    },
    {
      icon: Building2,
      name: "Business",
      count: "3.7k+ jobs",
      subcategories: ["Consulting", "Finance", "Legal", "HR"],
      color: "bg-cyan-500/10 text-cyan-600",
    },
    {
      icon: BookOpen,
      name: "Data & AI",
      count: "4.9k+ jobs",
      subcategories: ["Analysis", "ML", "Automation", "Research"],
      color: "bg-indigo-500/10 text-indigo-600",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Browse Categories
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
              Find work in any field
            </h2>
          </div>
          <Link
            to="/browse-jobs"
            className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            View all categories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/browse-jobs?category=${category.name.toLowerCase()}`}
              className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <category.icon className="w-7 h-7" />
              </div>
              
              <h3 className="text-lg font-display font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">{category.count}</p>
              
              <div className="flex flex-wrap gap-2">
                {category.subcategories.map((sub) => (
                  <span
                    key={sub}
                    className="px-2 py-1 text-xs rounded-md bg-secondary text-muted-foreground"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
