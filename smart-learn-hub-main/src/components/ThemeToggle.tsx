import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

const ThemeToggle = () => {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("sc_theme");
    return stored ? stored === "dark" : true;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.classList.toggle("light", !dark);
    localStorage.setItem("sc_theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className={cn(
        "relative flex items-center w-14 h-7 rounded-full border transition-all duration-300",
        dark
          ? "bg-muted border-primary/30"
          : "bg-primary/10 border-primary/30"
      )}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span
        className={cn(
          "absolute flex items-center justify-center w-5 h-5 rounded-full transition-all duration-300 shadow-sm",
          dark
            ? "left-1 bg-primary text-primary-foreground"
            : "left-8 bg-primary text-primary-foreground"
        )}
      >
        {dark ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
      </span>
    </button>
  );
};

export default ThemeToggle;
