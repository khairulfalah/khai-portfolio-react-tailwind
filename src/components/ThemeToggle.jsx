import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => document.documentElement.classList.contains("dark"));

  const toggleTheme = () => {
    const next = !isDarkMode;
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* storage tidak tersedia */ }
    setIsDarkMode(next);
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn("rounded-lg bg-background p-2 text-muted-foreground transition-colors duration-300 hover:text-primary focus:outline-hidden")}
      aria-label={isDarkMode ? "Ganti ke tema terang" : "Ganti ke tema gelap"}
    >
      {isDarkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5" />}
    </button>
  );
};
