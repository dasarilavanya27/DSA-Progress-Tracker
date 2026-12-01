import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Notebook } from "lucide-react";
import { useAppStore } from "@/store/AppStore";
import { addDaysISO, diffInDays, formatNice, todayISO } from "@/lib/dates";
import type { Problem } from "@/lib/types";
import { EmptyState } from "@/components/EmptyState";

interface DayEntry {
  date: string;
  dayNumber: number;
  solvedProblems: Problem[];
  studyHours: number;
  notes: string;
}

export function DailyTracker() {
  const { problems, dailyLogs, upsertDailyLog, settings } = useAppStore();

  const entries: DayEntry[] = useMemo(() => {
    const today = todayISO();
    const start = settings.startDate;
    const end = today < start ? start : today;

    const dates = new Set<string>();
    // Every day from challenge start through today
    const span = Math.max(0, diffInDays(end, start));
    for (let i = 0; i <= span; i++) {
      dates.add(addDaysISO(start, i));
    }
    // Include any older activity outside the window
    for (const p of problems) {
      if (p.solvedAt) dates.add(p.solvedAt);
    }
    for (const l of dailyLogs) {
      if (l.studyHours > 0 || l.notes.trim().length > 0) dates.add(l.date);
    }

    const list: DayEntry[] = Array.from(dates).map((date) => {
      const solvedProblems = problems.filter(
        (p) => p.status === "Solved" && p.solvedAt === date
      );
      const log = dailyLogs.find((l) => l.date === date);
      const dayNumber = Math.max(1, diffInDays(date, start) + 1);
      return {
        date,
        dayNumber,
        solvedProblems,
        studyHours: log?.studyHours ?? 0,
        notes: log?.notes ?? "",
      };
    });

    return list.sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [problems, dailyLogs, settings.startDate]);

  const totalSolved = useMemo(
    () => problems.filter((p) => p.status === "Solved").length,
    [problems]
  );
  const totalHours = useMemo(
    () => dailyLogs.reduce((acc, l) => acc + l.studyHours, 0),
    [dailyLogs]
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <SummaryStat label="Active days" value={entries.filter((e) => e.solvedProblems.length > 0 || e.studyHours > 0).length} />
        <SummaryStat label="Problems solved" value={totalSolved} />
        <SummaryStat label="Total hours" value={`${totalHours.toFixed(1)}h`} />
      </div>

      <p className="text-xs text-muted dark:text-muted-dark">
        Tracking from {formatNice(settings.startDate)}. Each day lists problems
        marked <span className="font-medium">Solved</span> on that date — add
        hours and notes below.
      </p>

      {entries.length === 0 ? (
        <EmptyState
          icon={Notebook}
          title="No activity yet"
          description="Head to Problems and mark your first solve to start tracking."
        />
      ) : (
        <div className="flex flex-col gap-2.5">
          {entries.map((e) => (
            <DayCard
              key={e.date}
              entry={e}
              onSave={(studyHours, notes) =>
                upsertDailyLog({
                  date: e.date,
                  studyHours,
                  notes,
                  problemsSolved: e.solvedProblems.length,
                })
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

function SummaryStat({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="card px-4 py-3">
      <div className="label">{label}</div>
      <div className="mt-1 text-xl font-semibold tabular-nums">{value}</div>
    </div>
  );
}

interface DayCardProps {
  entry: DayEntry;
  onSave: (studyHours: number, notes: string) => void;
}

function DayCard({ entry, onSave }: DayCardProps) {
  const [open, setOpen] = useState(entry.date === todayISO());
  const [hours, setHours] = useState(entry.studyHours);
  const [notes, setNotes] = useState(entry.notes);

  const dirty = hours !== entry.studyHours || notes !== entry.notes;
  const isToday = entry.date === todayISO();

  return (
    <div className="card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
      >
        {open ? (
          <ChevronDown className="h-4 w-4 text-muted dark:text-muted-dark" />
        ) : (
          <ChevronRight className="h-4 w-4 text-muted dark:text-muted-dark" />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-sm font-semibold">
            {formatNice(entry.date)}
            <span className="text-xs font-normal text-muted dark:text-muted-dark">
              Day {entry.dayNumber}
            </span>
            {isToday && (
              <span className="badge border-neutral-200 bg-neutral-50 text-[10px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                Today
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted dark:text-muted-dark">
          <span className="tabular-nums">
            {entry.solvedProblems.length} solved
          </span>
          <span className="tabular-nums">
            {entry.studyHours.toFixed(1)}h
          </span>
        </div>
      </button>

      {open && (
        <div className="border-t border-border px-4 py-4 dark:border-border-dark">
          {entry.solvedProblems.length > 0 ? (
            <div>
              <div className="label mb-2">Problems solved</div>
              <ul className="flex flex-col gap-1.5">
                {entry.solvedProblems.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <a
                      href={p.leetcodeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      {p.name}
                    </a>
                    <span className="text-[11px] text-muted dark:text-muted-dark">
                      · {p.category}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-sm text-muted dark:text-muted-dark">
              No problems solved on this day.
            </p>
          )}

          <div className="mt-4 grid gap-3 md:grid-cols-[160px_1fr_auto] md:items-start">
            <label className="flex flex-col gap-1.5">
              <span className="label">Study hours</span>
              <input
                type="number"
                min={0}
                step={0.25}
                className="input"
                value={hours}
                onChange={(e) => setHours(Number(e.target.value) || 0)}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="label">Notes</span>
              <textarea
                className="input min-h-[72px] resize-y"
                placeholder="Patterns, mistakes, takeaways…"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>

            <div className="flex items-end md:pt-[22px]">
              <button
                type="button"
                onClick={() => onSave(Math.max(0, hours), notes)}
                disabled={!dirty}
                className="btn-primary w-full md:w-auto"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
