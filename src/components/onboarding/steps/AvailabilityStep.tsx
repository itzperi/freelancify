import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Clock, CheckCircle2, Calendar } from "lucide-react";

interface AvailabilityStepProps {
  timezone: string;
  isAvailable: boolean;
  onTimezoneChange: (tz: string) => void;
  onAvailabilityChange: (available: boolean) => void;
}

const TIMEZONES = [
  { value: "America/New_York", label: "Eastern Time (ET)" },
  { value: "America/Chicago", label: "Central Time (CT)" },
  { value: "America/Denver", label: "Mountain Time (MT)" },
  { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
  { value: "America/Anchorage", label: "Alaska Time (AKT)" },
  { value: "Pacific/Honolulu", label: "Hawaii Time (HT)" },
  { value: "Europe/London", label: "London (GMT)" },
  { value: "Europe/Paris", label: "Paris (CET)" },
  { value: "Europe/Berlin", label: "Berlin (CET)" },
  { value: "Asia/Dubai", label: "Dubai (GST)" },
  { value: "Asia/Kolkata", label: "India (IST)" },
  { value: "Asia/Singapore", label: "Singapore (SGT)" },
  { value: "Asia/Tokyo", label: "Tokyo (JST)" },
  { value: "Australia/Sydney", label: "Sydney (AEDT)" },
];

export const AvailabilityStep = ({
  timezone,
  isAvailable,
  onTimezoneChange,
  onAvailabilityChange,
}: AvailabilityStepProps) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-display font-bold text-foreground mb-2">
          Set your availability
        </h1>
        <p className="text-muted-foreground">
          Help clients know when they can reach you
        </p>
      </div>

      {/* Timezone */}
      <div className="space-y-2">
        <Label className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          Your Timezone
        </Label>
        <Select value={timezone} onValueChange={onTimezoneChange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select timezone" />
          </SelectTrigger>
          <SelectContent>
            {TIMEZONES.map((tz) => (
              <SelectItem key={tz.value} value={tz.value}>
                {tz.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Detected: {Intl.DateTimeFormat().resolvedOptions().timeZone}
        </p>
      </div>

      {/* Availability Toggle */}
      <div className="p-6 rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isAvailable ? "bg-accent/10" : "bg-secondary"
            }`}>
              <CheckCircle2 className={`w-5 h-5 ${
                isAvailable ? "text-accent" : "text-muted-foreground"
              }`} />
            </div>
            <div>
              <p className="font-medium text-foreground">Available for Work</p>
              <p className="text-sm text-muted-foreground">
                {isAvailable 
                  ? "Clients can invite you to projects" 
                  : "You won't appear in search results"}
              </p>
            </div>
          </div>
          <Switch
            checked={isAvailable}
            onCheckedChange={onAvailabilityChange}
          />
        </div>
      </div>

      {/* Info Card */}
      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">
              You're almost ready!
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              After completing setup, you can update your availability anytime 
              from your profile settings. Consider adding your weekly hours for 
              better matching.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
