import { useMemo } from "react";
import {
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Coffee,
  Lightbulb,
  Repeat,
  Target,
} from "lucide-react";
import { useAppStore } from "@/store/AppStore";
import { computeChallenge } from "@/store/selectors";
import type { Category } from "@/lib/types";
import { ProgressBar } from "@/components/ProgressBar";

interface Phase {
  id: number;
  range: [number, number]; // inclusive day range
  topics: Category[];
  target: number; // problems
  note?: string;
}

const PHASES: Phase[] = [
  { id: 1, range: [1, 7], topics: ["Arrays & Hashing"], target: 20 },
  {
    id: 2,
    range: [8, 14],
    topics: ["Two Pointers", "Sliding Window", "Stack"],
    target: 20,
  },
  { id: 3, range: [15, 21], topics: ["Binary Search", "Linked List"], target: 15 },
  { id: 4, range: [22, 30], topics: ["Trees", "Heap"], target: 20 },
  { id: 5, range: [31, 37], topics: ["Graphs", "Backtracking"], target: 15 },
  {
    id: 6,
    range: [38, 45],
    topics: ["Dynamic Programming"],
    target: 18,
    note: "+ Revision + Mock Interviews",
  },
];

interface WeekMode {
  label: string;
  range: [number, number];
  problemsPerDay: string;
  mix: string;
  focus: string;
}

const WEEK_MODES: WeekMode[] = [
  {
    label: "Week 1–2 · Build Foundations",
    range: [1, 14],
    problemsPerDay: "3 / day",
    mix: "1 Easy · 2 Medium",
    focus:
      "Understand patterns deeply. Read editorials, write notes, and rewrite optimal solutions from scratch.",
  },
  {
    label: "Week 3–6 · Interview Mode",
    range: [15, 45],
    problemsPerDay: "4–5 / day",
    mix: "Mostly Medium · 1 Hard occasionally",
    focus:
      "Solve under a timer (30–40 min per problem). Treat each session like a live round.",
  },
];

const SCHEDULE = [
  {
    time: "9:00 – 11:00",
    title: "Learn & solve",
    body: "Revise the day's pattern, then solve your first 2 problems.",
    icon: Lightbulb,
  },
  {
    time: "11:00 – 11:30",
    title: "Break",
    body: "Step away from the screen.",
    icon: Coffee,
  },
  {
    time: "11:30 – 1:00",
    title: "Solve & document",
    body: "1–2 more problems. Write pattern notes you'd want at 3am the night before an interview.",
    icon: Target,
  },
  {
    time: "2:00 – 3:00",
    title: "Revision",
    body: "Revisit previously solved problems flagged for Revision.",
    icon: Repeat,
  },
  {
    time: "6:00 – 7:00",
    title: "Mock practice",
    body: "Re-solve one old problem without looking. Talk through your approach aloud.",
    icon: CheckCircle2,
  },
];

export function Plan() {
  const { problems, settings } = useAppStore();
  const challenge = useMemo(
    () => computeChallenge(problems, settings.startDate, settings.durationDays),
    [problems, settings.startDate, settings.durationDays]
  );

  const day = Math.max(1, Math.min(challenge.dayNumber, 45));
  const activePhase = PHASES.find((p) => day >= p.range[0] && day <= p.range[1]);
  const activeWeekMode = WEEK_MODES.find(
    (w) => day >= w.range[0] && day <= w.range[1]
  );

  const phaseProgress = useMemo(() => {
    return PHASES.map((phase) => {
      const inPhase = problems.filter((p) => phase.topics.includes(p.category));
      const solved = inPhase.filter((p) => p.status === "Solved").length;
      return {
        phase,
        solvedInPhase: solved,
        totalInPhase: inPhase.length,
        percent: Math.min(
          100,
          Math.round((solved / phase.target) * 100)
        ),
      };
    });
  }, [problems]);

  return (
    <div className="flex flex-col gap-7">
      {/* Hero */}
      <section className="card p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <h2 className="text-base font-semibold tracking-tight">
              Target for 45 days
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              Aim for{" "}
              <span className="font-semibold">
                100–120 problems with deep revision
              </span>{" "}
              over 150 problems rushed without understanding. Depth beats
              volume — patterns you can recreate from memory will get the offer.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs dark:border-border-dark dark:bg-surface-dark">
            <CalendarCheck2 className="h-4 w-4 text-muted dark:text-muted-dark" />
            <span className="tabular-nums">
              Day{" "}
              <span className="font-semibold">
                {Math.min(challenge.dayNumber, 45)}
              </span>{" "}
              of 45
            </span>
          </div>
        </div>
      </section>

      {/* Today's focus */}
      {activePhase && activeWeekMode && (
        <section>
          <SectionTitle title="Where you are today" />
          <div className="grid gap-3 md:grid-cols-2">
            <div className="card p-5">
              <div className="label">Current phase</div>
              <div className="mt-1 text-lg font-semibold">
                Phase {activePhase.id} · {activePhase.topics.join(", ")}
              </div>
              <p className="mt-1 text-xs text-muted dark:text-muted-dark">
                Days {activePhase.range[0]}–{activePhase.range[1]} ·{" "}
                {activePhase.target} problem target
                {activePhase.note ? ` ${activePhase.note}` : ""}
              </p>
              {(() => {
                const pp = phaseProgress.find(
                  (p) => p.phase.id === activePhase.id
                )!;
                return (
                  <>
                    <ProgressBar value={pp.percent} className="mt-4" showLabel />
                    <p className="mt-2 text-xs text-muted dark:text-muted-dark">
                      {pp.solvedInPhase} / {activePhase.target} solved in this
                      phase
                    </p>
                  </>
                );
              })()}
            </div>

            <div className="card p-5">
              <div className="label">Today's mode</div>
              <div className="mt-1 text-lg font-semibold">
                {activeWeekMode.label}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <Mini label="Daily target" value={activeWeekMode.problemsPerDay} />
                <Mini label="Mix" value={activeWeekMode.mix} />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted dark:text-muted-dark">
                {activeWeekMode.focus}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Daily target by week mode */}
      <section>
        <SectionTitle title="Daily target" />
        <div className="grid gap-3 md:grid-cols-2">
          {WEEK_MODES.map((w) => {
            const isActive =
              day >= w.range[0] && day <= w.range[1];
            return (
              <div
                key={w.label}
                className={`card p-5 ${
                  isActive
                    ? "ring-2 ring-neutral-900 dark:ring-white"
                    : ""
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold">{w.label}</h3>
                  {isActive && (
                    <span className="badge border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900">
                      Active
                    </span>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <Mini label="Per day" value={w.problemsPerDay} />
                  <Mini label="Mix" value={w.mix} />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted dark:text-muted-dark">
                  {w.focus}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Daily schedule */}
      <section>
        <SectionTitle title="Suggested daily schedule" />
        <div className="card divide-y divide-border overflow-hidden dark:divide-border-dark">
          {SCHEDULE.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.time}
                className="grid grid-cols-[100px_1fr] gap-4 px-5 py-4 sm:grid-cols-[140px_auto_1fr] sm:items-start"
              >
                <div className="flex items-center gap-1.5 text-xs tabular-nums text-muted dark:text-muted-dark">
                  <Clock className="h-3.5 w-3.5" />
                  {s.time}
                </div>
                <Icon
                  className="hidden h-4 w-4 text-muted dark:text-muted-dark sm:block sm:mt-0.5"
                  strokeWidth={1.75}
                />
                <div className="col-span-2 sm:col-span-1">
                  <div className="text-sm font-semibold">{s.title}</div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted dark:text-muted-dark">
                    {s.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Weekly structure */}
      <section>
        <SectionTitle title="Weekly structure" />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="card p-5">
            <div className="label">Monday – Saturday</div>
            <div className="mt-1 text-base font-semibold">New problems</div>
            <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
              Push forward through the roadmap. Hit the daily target. Log every
              solve and capture one note per pattern.
            </p>
          </div>
          <div className="card p-5">
            <div className="label">Sunday</div>
            <div className="mt-1 text-base font-semibold">
              No new problems — revise
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-neutral-700 dark:text-neutral-300">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" />
                Re-solve 10–15 previously solved questions
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" />
                Update pattern notes & re-tag weak topics
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" />
                Identify the 3 hardest concepts to revisit next week
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 45-day roadmap */}
      <section>
        <SectionTitle title="45-day roadmap" />
        <div className="card divide-y divide-border overflow-hidden dark:divide-border-dark">
          {phaseProgress.map(({ phase, solvedInPhase, percent }) => {
            const isActive = activePhase?.id === phase.id;
            const isDone = day > phase.range[1];
            return (
              <div
                key={phase.id}
                className={`grid gap-3 px-5 py-4 sm:grid-cols-[80px_1fr_140px_1fr] sm:items-center ${
                  isActive
                    ? "bg-neutral-50 dark:bg-neutral-900/50"
                    : ""
                }`}
              >
                <div className="text-xs tabular-nums text-muted dark:text-muted-dark">
                  Days {phase.range[0]}–{phase.range[1]}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold">
                      {phase.topics.join(", ")}
                    </span>
                    {isActive && (
                      <span className="badge border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900">
                        Now
                      </span>
                    )}
                    {!isActive && isDone && (
                      <span className="badge border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                        Past
                      </span>
                    )}
                  </div>
                  {phase.note && (
                    <p className="mt-0.5 text-xs text-muted dark:text-muted-dark">
                      {phase.note}
                    </p>
                  )}
                </div>
                <div className="text-xs tabular-nums text-muted dark:text-muted-dark">
                  Target {phase.target}
                  {phase.id === 6 ? "–20" : ""} problems
                </div>
                <div className="flex items-center gap-3">
                  <ProgressBar value={percent} className="flex-1" />
                  <span className="w-16 text-right text-xs tabular-nums text-muted dark:text-muted-dark">
                    {solvedInPhase}/{phase.target}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
      {title}
    </h2>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border bg-surface px-2.5 py-1.5 dark:border-border-dark dark:bg-surface-dark">
      <div className="text-[10px] uppercase tracking-wide text-muted dark:text-muted-dark">
        {label}
      </div>
      <div className="mt-0.5 text-sm font-medium">{value}</div>
    </div>
  );
}
