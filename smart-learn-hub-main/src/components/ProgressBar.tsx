import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  variant?: "primary" | "secondary" | "accent" | "warning" | "success" | "destructive";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const barColors = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  accent: "bg-accent",
  warning: "bg-warning",
  success: "bg-success",
  destructive: "bg-destructive",
};

const sizes = { sm: "h-1.5", md: "h-2.5", lg: "h-4" };

const ProgressBar = ({ value, max = 100, variant = "primary", size = "md", showLabel = false }: ProgressBarProps) => {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <span>{Math.round(percent)}%</span>
        </div>
      )}
      <div className={cn("w-full bg-muted rounded-full overflow-hidden", sizes[size])}>
        <div
          className={cn("h-full rounded-full transition-all duration-700 ease-out", barColors[variant])}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
