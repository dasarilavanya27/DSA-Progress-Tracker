import { useMemo } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Flame,
  Sparkles,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAppStore } from "@/store/AppStore";
import {
  computeCategoryProgress,
  computeChallenge,
  computeProgress,
  computeStreak,
} from "@/store/selectors";
import { StatCard } from "@/components/StatCard";
import { ProgressBar } from "@/components/ProgressBar";
import { DayContext } from "@/components/DayContext";
import { formatDuration, formatNice, todayISO } from "@/lib/dates";

export function Dashboard() {
  const { problems, dailyLogs, focus, settings } = useAppStore();

  const stats = useMemo(
    () => computeProgress(problems, dailyLogs),
    [problems, dailyLogs]
  );
  const streak = useMemo(() => computeStreak(dailyLogs), [dailyLogs]);
  const challenge = useMemo(
    () => computeChallenge(problems, settings.startDate, settings.durationDays),
    [problems, settings.startDate, settings.durationDays]
  );
  const categories = useMemo(
    () => computeCategoryProgress(problems),
    [problems]
  );

  const today = todayISO();
  const todayFocusSeconds = focus.byDay[today] ?? 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="card px-4 py-3 sm:hidden">
        <DayContext />
      </div>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard
          label="Solved"
          value={
            <span className="flex items-baseline gap-1">
              {stats.solved}
              <span className="text-sm font-normal text-muted dark:text-muted-dark">
                / {stats.total}
              </span>
            </span>
          }
          icon={CheckCircle2}
          hint={`${stats.percent}% complete`}
        />
        <StatCard
          label="Today"
          value={stats.todaySolved}
          icon={Target}
          hint={
            stats.todaySolved > 0
              ? "problems solved today"
              : "Solve one today"
          }
        />
        <StatCard
          label="Streak"
          value={
            <span className="flex items-baseline gap-1">
              {streak}
              <span className="text-sm font-normal text-muted dark:text-muted-dark">
                {streak === 1 ? "day" : "days"}
              </span>
            </span>
          }
          icon={Flame}
        />
        <StatCard
          label="Focus today"
          value={formatDuration(todayFocusSeconds)}
          icon={Sparkles}
        />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-baseline justify-between">
            <div>
              <h2 className="text-sm font-semibold">Overall Progress</h2>
              <p className="mt-0.5 text-xs text-muted dark:text-muted-dark">
                {stats.solved} of {stats.total} problems solved
              </p>
            </div>
            <Link
              to="/problems"
              className="text-xs font-medium text-neutral-600 underline-offset-4 hover:underline dark:text-neutral-300"
            >
              View all →
            </Link>
          </div>
          <ProgressBar value={stats.percent} showLabel className="mt-4" />

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {categories.map((c) => (
              <div key={c.category}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium">{c.category}</span>
                  <span className="tabular-nums text-muted dark:text-muted-dark">
                    {c.solved}/{c.total}
                  </span>
                </div>
                <ProgressBar value={c.percent} className="mt-1.5" />
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-muted dark:text-muted-dark" />
            <h2 className="text-sm font-semibold">45-Day Challenge</h2>
          </div>
          <div className="mt-2 space-y-1 text-xs text-muted dark:text-muted-dark">
            <div className="flex justify-between gap-2">
              <span>Start date</span>
              <span className="font-medium text-neutral-800 dark:text-neutral-200">
                {formatNice(settings.startDate)}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span>Present day</span>
              <span className="font-medium text-neutral-800 dark:text-neutral-200">
                {formatNice(today)}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span>Challenge day</span>
              <span className="tabular-nums font-medium text-neutral-800 dark:text-neutral-200">
                Day {Math.min(challenge.dayNumber, challenge.totalDays)} of{" "}
                {challenge.totalDays}
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-2.5 text-sm">
            <Row label="Days left" value={Math.max(0, challenge.daysRemaining)} />
            <Row label="Remaining" value={`${challenge.remaining} problems`} />
            <Row
              label="Required pace"
              value={`${challenge.requiredPerDay} / day`}
            />
            <Row
              label="Status"
              value={
                <span
                  className={
                    challenge.isAhead
                      ? "font-medium text-emerald-600 dark:text-emerald-400"
                      : "font-medium text-amber-600 dark:text-amber-400"
                  }
                >
                  {challenge.isAhead ? "On track" : "Behind"}
                </span>
              }
            />
          </div>

          <div className="mt-5 flex gap-2">
            <Link to="/plan" className="btn-primary flex-1">
              Today's plan
            </Link>
            <Link to="/challenge" className="btn-secondary flex-1">
              Challenge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted dark:text-muted-dark">{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}
