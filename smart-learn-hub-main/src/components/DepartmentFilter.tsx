import { departments } from "@/lib/mockData";
import { cn } from "@/lib/utils";

interface DepartmentFilterProps {
  selected: string;
  onChange: (dept: string) => void;
  showAll?: boolean;
}

const DepartmentFilter = ({ selected, onChange, showAll = true }: DepartmentFilterProps) => (
  <div className="flex flex-wrap gap-2">
    {showAll && (
      <button
        onClick={() => onChange("All")}
        className={cn(
          "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200",
          selected === "All"
            ? "bg-primary/15 text-primary border-primary/30 shadow-sm"
            : "bg-muted text-muted-foreground border-border hover:border-primary/20 hover:text-foreground"
        )}
      >
        All Departments
      </button>
    )}
    {departments.map((d) => (
      <button
        key={d}
        onClick={() => onChange(d)}
        className={cn(
          "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200",
          selected === d
            ? "bg-primary/15 text-primary border-primary/30 shadow-sm"
            : "bg-muted text-muted-foreground border-border hover:border-primary/20 hover:text-foreground"
        )}
      >
        {d}
      </button>
    ))}
  </div>
);

export default DepartmentFilter;
