import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  icon?: LucideIcon;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card/50 px-6 py-12 text-center dark:border-border-dark dark:bg-card-dark/50">
      {Icon && (
        <div className="rounded-full border border-border bg-surface p-3 dark:border-border-dark dark:bg-surface-dark">
          <Icon className="h-5 w-5 text-muted dark:text-muted-dark" strokeWidth={1.75} />
        </div>
      )}
      <h3 className="text-base font-semibold">{title}</h3>
      {description && (
        <p className="max-w-md text-sm text-muted dark:text-muted-dark">
          {description}
        </p>
      )}
      {action}
    </div>
  );
}
