interface ProgressBarProps {
  value: number; // 0-100
  className?: string;
  showLabel?: boolean;
}

export function ProgressBar({ value, className, showLabel }: ProgressBarProps) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={`flex items-center gap-3 ${className ?? ""}`}>
      <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-neutral-900 transition-[width] duration-500 dark:bg-white"
          style={{ width: `${v}%` }}
        />
      </div>
      {showLabel && (
        <span className="w-10 text-right text-xs font-medium tabular-nums text-muted dark:text-muted-dark">
          {v}%
        </span>
      )}
    </div>
  );
}
