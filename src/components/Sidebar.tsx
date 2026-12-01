import { NavLink } from "react-router-dom";
import {
  CalendarDays,
  Code2,
  Compass,
  LayoutDashboard,
  ListChecks,
  Notebook,
  StickyNote,
  Target,
  TimerReset,
} from "lucide-react";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/plan", label: "Plan", icon: Compass },
  { to: "/problems", label: "Problems", icon: ListChecks },
  { to: "/daily", label: "Daily Tracker", icon: Notebook },
  { to: "/focus", label: "Focus Timer", icon: TimerReset },
  { to: "/progress", label: "Progress", icon: Target },
  { to: "/challenge", label: "45-Day Challenge", icon: CalendarDays },
  { to: "/notes", label: "Notes", icon: StickyNote },
];

interface SidebarProps {
  onNavigate?: () => void;
}

export function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside className="flex h-full w-60 flex-col gap-1 border-r border-border bg-card px-3 py-4 dark:border-border-dark dark:bg-card-dark">
      <div className="flex items-center gap-2 px-2 pb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
          <Code2 className="h-4 w-4" strokeWidth={2.25} />
        </div>
        <div>
          <div className="text-sm font-semibold leading-none">DSA Tracker</div>
          <div className="mt-1 text-[11px] text-muted dark:text-muted-dark">
            NeetCode 150 · 45 days
          </div>
        </div>
      </div>

      <nav className="flex flex-col gap-0.5">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              [
                "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100"
                  : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100",
              ].join(" ")
            }
          >
            <Icon className="h-4 w-4" strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-lg border border-border bg-surface p-3 text-[11px] text-muted dark:border-border-dark dark:bg-surface-dark dark:text-muted-dark">
        Tip: Mark problems as <span className="font-medium">Solved</span> from
        the Problems page — your stats and streak update instantly.
      </div>
    </aside>
  );
}
