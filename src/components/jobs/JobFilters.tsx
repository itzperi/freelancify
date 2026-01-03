import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface JobFiltersProps {
  onFiltersChange?: (filters: any) => void;
}

const JobFilters = ({ onFiltersChange }: JobFiltersProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [budgetRange, setBudgetRange] = useState([0, 10000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<string[]>([]);
  const [selectedProjectType, setSelectedProjectType] = useState<string[]>([]);

  const categories = [
    "Development",
    "Design",
    "Writing",
    "Marketing",
    "Video & Animation",
    "Audio",
    "Business",
    "Data & AI",
  ];

  const experienceLevels = [
    { id: "beginner", label: "Beginner Friendly", count: 1234 },
    { id: "intermediate", label: "Intermediate", count: 2456 },
    { id: "expert", label: "Expert Level", count: 891 },
  ];

  const projectTypes = [
    { id: "fixed", label: "Fixed Price", count: 3421 },
    { id: "hourly", label: "Hourly Rate", count: 1892 },
    { id: "milestone", label: "Milestone Based", count: 756 },
  ];

  const handleCategoryChange = (category: string, checked: boolean) => {
    setSelectedCategories(prev =>
      checked ? [...prev, category] : prev.filter(c => c !== category)
    );
  };

  const handleExperienceChange = (level: string, checked: boolean) => {
    setSelectedExperience(prev =>
      checked ? [...prev, level] : prev.filter(l => l !== level)
    );
  };

  const handleProjectTypeChange = (type: string, checked: boolean) => {
    setSelectedProjectType(prev =>
      checked ? [...prev, type] : prev.filter(t => t !== type)
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setBudgetRange([0, 10000]);
    setSelectedCategories([]);
    setSelectedExperience([]);
    setSelectedProjectType([]);
  };

  const hasActiveFilters = 
    searchQuery || 
    budgetRange[0] > 0 || 
    budgetRange[1] < 10000 || 
    selectedCategories.length > 0 || 
    selectedExperience.length > 0 || 
    selectedProjectType.length > 0;

  return (
    <div className="bg-card rounded-2xl border border-border/50 p-6">
      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search jobs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filter Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Filters</span>
        </div>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs h-7">
            <X className="w-3 h-3 mr-1" />
            Clear all
          </Button>
        )}
      </div>

      <Accordion type="multiple" defaultValue={["budget", "category", "experience"]} className="space-y-2">
        {/* Budget Range */}
        <AccordionItem value="budget" className="border-none">
          <AccordionTrigger className="text-sm font-medium py-2 hover:no-underline">
            Budget Range
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-4">
              <Slider
                value={budgetRange}
                onValueChange={setBudgetRange}
                max={10000}
                step={100}
                className="mt-2"
              />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">${budgetRange[0].toLocaleString()}</span>
                <span className="text-muted-foreground">${budgetRange[1].toLocaleString()}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Categories */}
        <AccordionItem value="category" className="border-none">
          <AccordionTrigger className="text-sm font-medium py-2 hover:no-underline">
            Category
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-3">
              {categories.map((category) => (
                <div key={category} className="flex items-center gap-2">
                  <Checkbox
                    id={`cat-${category}`}
                    checked={selectedCategories.includes(category)}
                    onCheckedChange={(checked) => 
                      handleCategoryChange(category, checked as boolean)
                    }
                  />
                  <Label
                    htmlFor={`cat-${category}`}
                    className="text-sm text-muted-foreground cursor-pointer"
                  >
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Experience Level */}
        <AccordionItem value="experience" className="border-none">
          <AccordionTrigger className="text-sm font-medium py-2 hover:no-underline">
            Experience Level
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-3">
              {experienceLevels.map((level) => (
                <div key={level.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id={`exp-${level.id}`}
                      checked={selectedExperience.includes(level.id)}
                      onCheckedChange={(checked) => 
                        handleExperienceChange(level.id, checked as boolean)
                      }
                    />
                    <Label
                      htmlFor={`exp-${level.id}`}
                      className="text-sm text-muted-foreground cursor-pointer"
                    >
                      {level.label}
                    </Label>
                  </div>
                  <span className="text-xs text-muted-foreground">{level.count}</span>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Project Type */}
        <AccordionItem value="type" className="border-none">
          <AccordionTrigger className="text-sm font-medium py-2 hover:no-underline">
            Project Type
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="space-y-3">
              {projectTypes.map((type) => (
                <div key={type.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id={`type-${type.id}`}
                      checked={selectedProjectType.includes(type.id)}
                      onCheckedChange={(checked) => 
                        handleProjectTypeChange(type.id, checked as boolean)
                      }
                    />
                    <Label
                      htmlFor={`type-${type.id}`}
                      className="text-sm text-muted-foreground cursor-pointer"
                    >
                      {type.label}
                    </Label>
                  </div>
                  <span className="text-xs text-muted-foreground">{type.count}</span>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Button variant="hero" className="w-full mt-6">
        Apply Filters
      </Button>
    </div>
  );
};

export default JobFilters;
