import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: LucideIcon;
}

export function StatCard({ label, value, hint, icon: Icon }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between">
        <span className="label">{label}</span>
        {Icon && (
          <Icon className="h-4 w-4 text-muted dark:text-muted-dark" strokeWidth={1.75} />
        )}
      </div>
      <div className="text-2xl font-semibold tracking-tight">{value}</div>
      {hint && (
        <div className="text-xs text-muted dark:text-muted-dark">{hint}</div>
      )}
    </div>
  );
}
