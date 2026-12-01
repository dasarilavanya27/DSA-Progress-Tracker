import { useMemo } from "react";
import { useAppStore } from "@/store/AppStore";
import { computeChallenge } from "@/store/selectors";
import { formatNice, todayISO } from "@/lib/dates";

/**
 * Shows challenge start date + today's date so both stay visible for context
 * (especially after midnight when "today" rolls forward).
 */
export function DayContext({ className }: { className?: string }) {
  const { problems, settings } = useAppStore();
  const challenge = useMemo(
    () => computeChallenge(problems, settings.startDate, settings.durationDays),
    [problems, settings.startDate, settings.durationDays]
  );
  const today = todayISO();
  const dayNum = Math.min(challenge.dayNumber, challenge.totalDays);

  return (
    <div
      className={
        className ??
        "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted dark:text-muted-dark"
      }
    >
      <span>
        <span className="font-medium text-neutral-700 dark:text-neutral-300">
          Start
        </span>{" "}
        {formatNice(settings.startDate)}
      </span>
      <span className="text-neutral-300 dark:text-neutral-700" aria-hidden>
        ·
      </span>
      <span>
        <span className="font-medium text-neutral-700 dark:text-neutral-300">
          Today
        </span>{" "}
        {formatNice(today)}
      </span>
      <span className="text-neutral-300 dark:text-neutral-700" aria-hidden>
        ·
      </span>
      <span className="tabular-nums">
        Day {dayNum} of {challenge.totalDays}
      </span>
    </div>
  );
}
