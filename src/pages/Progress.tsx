import { useMemo } from "react";
import { useAppStore } from "@/store/AppStore";
import {
  computeCategoryProgress,
  computeDailyProgress,
  computeProgress,
} from "@/store/selectors";
import { ProgressBar } from "@/components/ProgressBar";
import { DayContext } from "@/components/DayContext";
import { formatNice, todayISO } from "@/lib/dates";

export function Progress() {
  const { problems, dailyLogs, settings } = useAppStore();
  const stats = useMemo(
    () => computeProgress(problems, dailyLogs),
    [problems, dailyLogs]
  );
  const categories = useMemo(
    () => computeCategoryProgress(problems),
    [problems]
  );
  const daily = useMemo(
    () => computeDailyProgress(problems, dailyLogs, settings.startDate),
    [problems, dailyLogs, settings.startDate]
  );

  const today = todayISO();
  const maxDaySolved = Math.max(1, ...daily.map((d) => d.solved));

  return (
    <div className="flex flex-col gap-6">
      <div className="card p-6">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold">Overall Completion</h2>
            <DayContext className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted dark:text-muted-dark" />
            <p className="mt-1 text-xs text-muted dark:text-muted-dark">
              {stats.solved} of {stats.total} problems solved
            </p>
          </div>
          <div className="text-3xl font-semibold tabular-nums">
            {stats.percent}%
          </div>
        </div>
        <ProgressBar value={stats.percent} className="mt-4" />
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-semibold">Progress by date</h2>
        <p className="mt-1 text-xs text-muted dark:text-muted-dark">
          From start ({formatNice(settings.startDate)}) through today (
          {formatNice(today)}). Mark problems as Solved to log them under
          today&apos;s date.
        </p>

        {daily.length === 0 ? (
          <p className="mt-5 text-sm text-muted dark:text-muted-dark">
            Tracking starts {formatNice(settings.startDate)}.
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {[...daily].reverse().map((d) => {
              const isToday = d.date === today;
              const isStart = d.date === settings.startDate;
              const barPct = Math.round((d.solved / maxDaySolved) * 100);
              return (
                <div
                  key={d.date}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[140px_minmax(0,1fr)_auto]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
                      <span className="truncate">{formatNice(d.date)}</span>
                      {isStart && (
                        <span className="badge border-neutral-200 bg-neutral-50 text-[10px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                          Start
                        </span>
                      )}
                      {isToday && (
                        <span className="badge border-neutral-200 bg-neutral-50 text-[10px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                          Today
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-muted dark:text-muted-dark">
                      Day {d.dayNumber} · {d.cumulativeSolved} total
                    </div>
                  </div>
                  <div className="col-span-2 hidden sm:block sm:col-span-1">
                    <div className="h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
                      <div
                        className="h-full rounded-full bg-neutral-900 transition-all dark:bg-neutral-100"
                        style={{
                          width: `${d.solved === 0 ? 0 : Math.max(8, barPct)}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="text-right text-sm tabular-nums">
                    <span className="font-semibold">{d.solved}</span>
                    <span className="ml-1 text-xs text-muted dark:text-muted-dark">
                      solved
                      {d.studyHours > 0 ? ` · ${d.studyHours.toFixed(1)}h` : ""}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="card p-6">
        <h2 className="text-sm font-semibold">Categories</h2>
        <p className="mt-1 text-xs text-muted dark:text-muted-dark">
          Distribution of solved problems across each topic.
        </p>

        <div className="mt-5 space-y-4">
          {categories.map((c) => (
            <div key={c.category}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{c.category}</span>
                <span className="tabular-nums text-muted dark:text-muted-dark">
                  {c.solved} / {c.total}
                  <span className="ml-3 text-xs">{c.percent}%</span>
                </span>
              </div>
              <ProgressBar value={c.percent} className="mt-1.5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
