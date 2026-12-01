import { CATEGORIES_ORDER } from "@/lib/neetcode150";
import { addDaysISO, diffInDays, todayISO } from "@/lib/dates";
import type { DailyLog, Problem } from "@/lib/types";

export interface ProgressStats {
  total: number;
  solved: number;
  remaining: number;
  percent: number;
  todaySolved: number;
}

export function computeProgress(
  problems: Problem[],
  dailyLogs: DailyLog[]
): ProgressStats {
  const total = problems.length;
  const solved = problems.filter((p) => p.status === "Solved").length;
  const remaining = total - solved;
  const percent = total === 0 ? 0 : Math.round((solved / total) * 100);
  const today = todayISO();
  const todayLog = dailyLogs.find((l) => l.date === today);
  const todaySolved =
    todayLog?.problemsSolved ??
    problems.filter((p) => p.status === "Solved" && p.solvedAt === today).length;
  return { total, solved, remaining, percent, todaySolved };
}

/**
 * Streak = consecutive days (ending today or yesterday) where solved > 0 OR studyHours > 0.
 */
export function computeStreak(dailyLogs: DailyLog[]): number {
  const active = new Set(
    dailyLogs
      .filter((l) => l.problemsSolved > 0 || l.studyHours > 0)
      .map((l) => l.date)
  );
  if (active.size === 0) return 0;

  const today = todayISO();
  const yesterday = addDaysISO(today, -1);
  let cursor: string;
  if (active.has(today)) cursor = today;
  else if (active.has(yesterday)) cursor = yesterday;
  else return 0;

  let streak = 0;
  while (active.has(cursor)) {
    streak += 1;
    cursor = addDaysISO(cursor, -1);
  }
  return streak;
}

export interface CategoryProgress {
  category: string;
  total: number;
  solved: number;
  remaining: number;
  percent: number;
}

export function computeCategoryProgress(
  problems: Problem[]
): CategoryProgress[] {
  return CATEGORIES_ORDER.map((category) => {
    const inCat = problems.filter((p) => p.category === category);
    const solved = inCat.filter((p) => p.status === "Solved").length;
    const total = inCat.length;
    return {
      category,
      total,
      solved,
      remaining: total - solved,
      percent: total === 0 ? 0 : Math.round((solved / total) * 100),
    };
  });
}

export interface ChallengeStats {
  dayNumber: number; // 1-indexed; can exceed durationDays if overdue
  daysRemaining: number; // can be negative
  totalDays: number;
  solved: number;
  remaining: number;
  requiredPerDay: number; // problems/day required to finish on time
  paceProjection: number; // days needed at current pace
  pacePerDay: number; // current solved per day average
  isAhead: boolean;
}

export function computeChallenge(
  problems: Problem[],
  startDate: string,
  durationDays: number
): ChallengeStats {
  const today = todayISO();
  const daysElapsed = Math.max(0, diffInDays(today, startDate));
  const dayNumber = daysElapsed + 1;
  const daysRemaining = durationDays - daysElapsed;
  const solved = problems.filter((p) => p.status === "Solved").length;
  const remaining = problems.length - solved;
  const requiredPerDay =
    daysRemaining > 0 ? Math.ceil(remaining / daysRemaining) : remaining;
  const pacePerDay = daysElapsed === 0 ? solved : solved / Math.max(1, daysElapsed);
  const paceProjection =
    pacePerDay > 0 ? Math.ceil(remaining / pacePerDay) : Infinity;
  const expectedSolvedByNow = (problems.length / durationDays) * daysElapsed;
  return {
    dayNumber,
    daysRemaining,
    totalDays: durationDays,
    solved,
    remaining,
    requiredPerDay,
    paceProjection,
    pacePerDay,
    isAhead: solved >= expectedSolvedByNow,
  };
}

export interface DailyProgress {
  date: string;
  dayNumber: number;
  solved: number;
  studyHours: number;
  cumulativeSolved: number;
}

/**
 * Day-by-day progress from challenge startDate through today (inclusive).
 */
export function computeDailyProgress(
  problems: Problem[],
  dailyLogs: DailyLog[],
  startDate: string
): DailyProgress[] {
  const today = todayISO();
  const end = today < startDate ? startDate : today;
  const days = Math.max(0, diffInDays(end, startDate));
  const result: DailyProgress[] = [];
  let cumulative = 0;

  for (let i = 0; i <= days; i++) {
    const date = addDaysISO(startDate, i);
    const solved = problems.filter(
      (p) => p.status === "Solved" && p.solvedAt === date
    ).length;
    const log = dailyLogs.find((l) => l.date === date);
    cumulative += solved;
    result.push({
      date,
      dayNumber: i + 1,
      solved,
      studyHours: log?.studyHours ?? 0,
      cumulativeSolved: cumulative,
    });
  }

  return result;
}
