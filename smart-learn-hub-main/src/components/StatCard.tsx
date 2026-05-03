import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  variant?: "default" | "primary" | "secondary" | "accent" | "warning" | "success";
  children?: ReactNode;
}

const variantStyles = {
  default: "bg-card border-border",
  primary: "bg-card border-primary/20",
  secondary: "bg-card border-secondary/20",
  accent: "bg-card border-primary/30",
  warning: "bg-card border-warning/20",
  success: "bg-card border-success/20",
};

const iconStyles = {
  default: "text-muted-foreground bg-muted",
  primary: "text-primary bg-primary/10",
  secondary: "text-secondary bg-secondary/10",
  accent: "text-primary bg-primary/15",
  warning: "text-warning bg-warning/10",
  success: "text-success bg-success/10",
};

const StatCard = ({ title, value, icon: Icon, description, variant = "default", children }: StatCardProps) => (
  <div className={cn(
    "rounded-xl border p-5 card-shadow hover:card-shadow-hover transition-all duration-300 animate-fade-in gold-border-hover",
    variantStyles[variant]
  )}>
    <div className="flex items-start justify-between">
      <div className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold text-card-foreground">{value}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      <div className={cn("p-2.5 rounded-lg border border-primary/10", iconStyles[variant])}>
        <Icon className="h-5 w-5" />
      </div>
    </div>
    {children && <div className="mt-3">{children}</div>}
  </div>
);

export default StatCard;
