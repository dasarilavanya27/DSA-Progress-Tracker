import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, Square, TimerReset } from "lucide-react";
import { useAppStore } from "@/store/AppStore";
import {
  addDaysISO,
  formatDuration,
  formatTimerClock,
  todayISO,
} from "@/lib/dates";
import { StatCard } from "@/components/StatCard";

type TimerState = "idle" | "running" | "paused";

export function FocusTimer() {
  const { focus, addFocusSeconds } = useAppStore();

  const [state, setState] = useState<TimerState>("idle");
  const [elapsed, setElapsed] = useState(0); // seconds in current session
  const startRef = useRef<number | null>(null); // ms epoch start of current run-leg
  const baseRef = useRef(0); // seconds accumulated before current run-leg
  const tickRef = useRef<number | null>(null);

  useEffect(() => {
    if (state !== "running") return;
    tickRef.current = window.setInterval(() => {
      if (startRef.current != null) {
        const live = Math.floor((Date.now() - startRef.current) / 1000);
        setElapsed(baseRef.current + live);
      }
    }, 250);
    return () => {
      if (tickRef.current) window.clearInterval(tickRef.current);
    };
  }, [state]);

  const start = () => {
    if (state === "running") return;
    startRef.current = Date.now();
    setState("running");
  };

  const pause = () => {
    if (state !== "running") return;
    if (startRef.current != null) {
      const live = Math.floor((Date.now() - startRef.current) / 1000);
      baseRef.current += live;
      setElapsed(baseRef.current);
    }
    startRef.current = null;
    setState("paused");
  };

  const stop = () => {
    let total = baseRef.current;
    if (state === "running" && startRef.current != null) {
      total += Math.floor((Date.now() - startRef.current) / 1000);
    }
    if (total > 0) addFocusSeconds(total);
    baseRef.current = 0;
    startRef.current = null;
    setElapsed(0);
    setState("idle");
  };

  const today = todayISO();
  const todaySeconds = focus.byDay[today] ?? 0;
  const weekSeconds = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < 7; i++) {
      const d = addDaysISO(today, -i);
      sum += focus.byDay[d] ?? 0;
    }
    return sum;
  }, [focus.byDay, today]);

  const last7 = useMemo(() => {
    const days: { date: string; seconds: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDaysISO(today, -i);
      days.push({ date: d, seconds: focus.byDay[d] ?? 0 });
    }
    return days;
  }, [focus.byDay, today]);

  const maxSeconds = Math.max(1, ...last7.map((d) => d.seconds));

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard
          label="Today"
          value={formatDuration(todaySeconds)}
          icon={TimerReset}
        />
        <StatCard label="This week" value={formatDuration(weekSeconds)} />
        <StatCard
          label="All time"
          value={formatDuration(focus.totalSeconds)}
        />
        <StatCard
          label="Current session"
          value={formatDuration(elapsed)}
          hint={state === "running" ? "Running…" : state === "paused" ? "Paused" : "Idle"}
        />
      </div>

      <div className="card flex flex-col items-center gap-6 p-8">
        <div
          className={`text-6xl font-semibold tabular-nums tracking-tight md:text-7xl ${
            state === "running" ? "text-neutral-900 dark:text-white" : ""
          }`}
        >
          {formatTimerClock(elapsed)}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {state !== "running" ? (
            <button type="button" className="btn-primary" onClick={start}>
              <Play className="h-4 w-4" />
              {state === "paused" ? "Resume" : "Start"}
            </button>
          ) : (
            <button type="button" className="btn-secondary" onClick={pause}>
              <Pause className="h-4 w-4" />
              Pause
            </button>
          )}
          <button
            type="button"
            className="btn-secondary"
            onClick={stop}
            disabled={state === "idle" && elapsed === 0}
          >
            <Square className="h-4 w-4" />
            Stop & save
          </button>
        </div>

        <p className="text-center text-xs text-muted dark:text-muted-dark">
          Time is added to today's focus total when you press Stop.
        </p>
      </div>

      <div className="card p-5">
        <h2 className="text-sm font-semibold">Last 7 days</h2>
        <div className="mt-4 grid grid-cols-7 gap-2">
          {last7.map((d) => {
            const height = Math.round((d.seconds / maxSeconds) * 100);
            return (
              <div key={d.date} className="flex flex-col items-center gap-1.5">
                <div className="relative flex h-24 w-full items-end overflow-hidden rounded-md bg-neutral-100 dark:bg-neutral-800">
                  <div
                    className="w-full bg-neutral-900 transition-all dark:bg-white"
                    style={{ height: `${height}%`, minHeight: d.seconds > 0 ? 4 : 0 }}
                    title={formatDuration(d.seconds)}
                  />
                </div>
                <span className="text-[10px] text-muted dark:text-muted-dark">
                  {new Date(d.date + "T00:00:00").toLocaleDateString(undefined, {
                    weekday: "short",
                  })}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
