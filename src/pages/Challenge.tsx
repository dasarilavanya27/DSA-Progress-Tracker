import { useMemo } from "react";
import { CalendarDays, Target, TrendingUp } from "lucide-react";
import { useAppStore } from "@/store/AppStore";
import { computeChallenge } from "@/store/selectors";
import { ProgressBar } from "@/components/ProgressBar";
import { StatCard } from "@/components/StatCard";
import { DayContext } from "@/components/DayContext";
import { addDaysISO, formatNice, todayISO } from "@/lib/dates";

export function Challenge() {
  const { problems, settings, updateSettings } = useAppStore();
  const challenge = useMemo(
    () => computeChallenge(problems, settings.startDate, settings.durationDays),
    [problems, settings.startDate, settings.durationDays]
  );

  const today = todayISO();
  const elapsedPct = Math.min(
    100,
    Math.round((Math.max(0, challenge.dayNumber - 1) / challenge.totalDays) * 100)
  );

  const projectedFinish = useMemo(() => {
    if (!Number.isFinite(challenge.paceProjection)) return null;
    return addDaysISO(today, challenge.paceProjection);
  }, [challenge.paceProjection, today]);

  return (
    <div className="flex flex-col gap-5">
      <div className="card p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold">45-Day Switch Challenge</h2>
            <DayContext className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted dark:text-muted-dark" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-xs">
              <span className="label">Start date</span>
              <input
                type="date"
                className="input h-8 w-40"
                value={settings.startDate}
                onChange={(e) => updateSettings({ startDate: e.target.value })}
              />
            </label>
            <label className="flex items-center gap-2 text-xs">
              <span className="label">Days</span>
              <input
                type="number"
                min={1}
                max={365}
                className="input h-8 w-20"
                value={settings.durationDays}
                onChange={(e) =>
                  updateSettings({
                    durationDays: Math.max(1, Number(e.target.value) || 1),
                  })
                }
              />
            </label>
          </div>
        </div>

        <div className="mt-4 max-w-sm rounded-lg border border-border px-3 py-2 text-sm dark:border-border-dark">
          <div className="label">Present day</div>
          <div className="mt-0.5 font-medium">{formatNice(today)}</div>
          <div className="text-xs text-muted dark:text-muted-dark">
            Day {Math.min(challenge.dayNumber, challenge.totalDays)} of{" "}
            {challenge.totalDays}
          </div>
        </div>

        <ProgressBar value={elapsedPct} className="mt-4" showLabel />
      </div>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard
          label="Day number"
          value={
            <span className="flex items-baseline gap-1">
              {Math.min(challenge.dayNumber, challenge.totalDays)}
              <span className="text-sm font-normal text-muted dark:text-muted-dark">
                / {challenge.totalDays}
              </span>
            </span>
          }
          icon={CalendarDays}
        />
        <StatCard
          label="Days remaining"
          value={Math.max(0, challenge.daysRemaining)}
          icon={CalendarDays}
        />
        <StatCard
          label="Problems solved"
          value={challenge.solved}
          icon={Target}
        />
        <StatCard
          label="Problems left"
          value={challenge.remaining}
          icon={Target}
        />
        <StatCard
          label="Required per day"
          value={`${challenge.requiredPerDay}`}
          icon={TrendingUp}
          hint={
            challenge.daysRemaining > 0
              ? "to finish on time"
              : "Challenge window ended"
          }
        />
        <StatCard
          label="Current pace"
          value={`${challenge.pacePerDay.toFixed(1)} / day`}
          icon={TrendingUp}
        />
        <StatCard
          label="Projected finish"
          value={
            Number.isFinite(challenge.paceProjection)
              ? `${challenge.paceProjection} days`
              : "—"
          }
          hint={
            projectedFinish ? `Around ${formatNice(projectedFinish)}` : "Solve 1+ first"
          }
        />
        <StatCard
          label="Status"
          value={
            <span
              className={
                challenge.isAhead
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-amber-600 dark:text-amber-400"
              }
            >
              {challenge.isAhead ? "On track" : "Behind"}
            </span>
          }
        />
      </section>

      <div className="card p-5">
        <p className="text-sm leading-relaxed">
          {Number.isFinite(challenge.paceProjection) ? (
            <>
              At your current pace,{" "}
              <span className="font-semibold">
                you will finish in {challenge.paceProjection} days
              </span>
              {projectedFinish ? ` (around ${formatNice(projectedFinish)})` : ""}.
            </>
          ) : (
            <>Solve at least one problem to see a projection.</>
          )}{" "}
          {challenge.daysRemaining > 0 && challenge.remaining > 0 && (
            <>
              To finish within the challenge window, target{" "}
              <span className="font-semibold">{challenge.requiredPerDay}</span>{" "}
              problem{challenge.requiredPerDay === 1 ? "" : "s"} per day.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
