import { Menu, Moon, Sun } from "lucide-react";
import { useAppStore } from "@/store/AppStore";
import { useLocation } from "react-router-dom";
import { DayContext } from "@/components/DayContext";

const TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/plan": "Plan",
  "/problems": "Problem Tracker",
  "/daily": "Daily Tracker",
  "/focus": "Focus Timer",
  "/progress": "Progress",
  "/challenge": "45-Day Challenge",
  "/notes": "Notes",
};

interface HeaderProps {
  onMenu: () => void;
}

export function Header({ onMenu }: HeaderProps) {
  const { settings, updateSettings } = useAppStore();
  const { pathname } = useLocation();
  const title = TITLES[pathname] ?? "DSA Tracker";
  const isDark = settings.theme === "dark";

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-card/80 px-4 backdrop-blur dark:border-border-dark dark:bg-card-dark/80">
      <button
        type="button"
        onClick={onMenu}
        className="btn-ghost -ml-2 h-9 w-9 p-0 md:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-4 w-4" />
      </button>
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-base font-semibold">{title}</h1>
        <DayContext className="mt-0.5 hidden flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted dark:text-muted-dark sm:flex" />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          onClick={() =>
            updateSettings({ theme: isDark ? "light" : "dark" })
          }
          className="btn-secondary h-9 w-9 p-0"
          aria-label="Toggle theme"
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
