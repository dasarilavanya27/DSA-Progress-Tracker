import type { Difficulty } from "@/lib/types";

interface Props {
  difficulty: Difficulty;
}

const STYLES: Record<Difficulty, string> = {
  Easy: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300",
  Medium:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300",
  Hard: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300",
};

export function DifficultyBadge({ difficulty }: Props) {
  return <span className={`badge ${STYLES[difficulty]}`}>{difficulty}</span>;
}
