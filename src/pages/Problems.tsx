import { useMemo, useState } from "react";
import { ExternalLink, Search, X } from "lucide-react";
import { useAppStore } from "@/store/AppStore";
import { CATEGORIES_ORDER } from "@/lib/neetcode150";
import type { Category, Problem, ProblemStatus } from "@/lib/types";
import { DifficultyBadge } from "@/components/DifficultyBadge";
import { EmptyState } from "@/components/EmptyState";

const STATUS_FILTERS: (ProblemStatus | "All")[] = [
  "All",
  "Not Started",
  "Solved",
  "Revision",
];

export function Problems() {
  const { problems, setProblemStatus, resetProblems } = useAppStore();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ProblemStatus | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return problems.filter((p) => {
      if (status !== "All" && p.status !== status) return false;
      if (q && !p.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [problems, query, status]);

  const byCategory = useMemo(() => {
    const map = new Map<Category, Problem[]>();
    for (const c of CATEGORIES_ORDER) map.set(c, []);
    for (const p of filtered) map.get(p.category)?.push(p);
    return CATEGORIES_ORDER.map((c) => ({
      category: c,
      problems: map.get(c) ?? [],
      // counts based on *all* problems (not filtered) for accurate per-category progress
      total: problems.filter((p) => p.category === c).length,
      solved: problems.filter(
        (p) => p.category === c && p.status === "Solved"
      ).length,
    })).filter((s) => s.problems.length > 0);
  }, [filtered, problems]);

  const hasFilters = query.trim().length > 0 || status !== "All";
  const totalShown = filtered.length;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted dark:text-muted-dark" />
          <input
            type="search"
            className="input pl-9"
            placeholder="Search NeetCode 150…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {STATUS_FILTERS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                className={`badge cursor-pointer ${
                  status === s
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900"
                    : "border-border bg-card text-muted hover:text-neutral-900 dark:border-border-dark dark:bg-card-dark dark:text-muted-dark dark:hover:text-neutral-100"
                }`}
              >
                {s}
              </button>
            ))}
            {hasFilters && (
              <button
                type="button"
                className="ml-1 inline-flex items-center gap-1 text-xs text-muted hover:text-neutral-900 dark:text-muted-dark dark:hover:text-neutral-100"
                onClick={() => {
                  setQuery("");
                  setStatus("All");
                }}
              >
                <X className="h-3 w-3" />
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs text-muted dark:text-muted-dark">
            <span className="tabular-nums">{totalShown} problems</span>
            <button
              type="button"
              className="underline-offset-4 hover:underline"
              onClick={() => {
                if (
                  confirm(
                    "Reset all problem statuses to Not Started? This will clear all your solves."
                  )
                )
                  resetProblems();
              }}
            >
              Reset progress
            </button>
          </div>
        </div>
      </div>

      {byCategory.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No problems match"
          description="Try clearing filters or adjusting your search."
        />
      ) : (
        <div className="flex flex-col gap-7">
          {byCategory.map(({ category, problems: list, total, solved }) => (
            <section key={category}>
              <div className="mb-2 flex items-baseline justify-between">
                <h2 className="text-base font-semibold tracking-tight">
                  {category}
                </h2>
                <span className="text-xs tabular-nums text-muted dark:text-muted-dark">
                  {solved} / {total} solved
                </span>
              </div>
              <ul className="card divide-y divide-border overflow-hidden dark:divide-border-dark">
                {list.map((p) => (
                  <ProblemItem
                    key={p.id}
                    problem={p}
                    onStatusChange={(s) => setProblemStatus(p.id, s)}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

interface ProblemItemProps {
  problem: Problem;
  onStatusChange: (status: ProblemStatus) => void;
}

function ProblemItem({ problem, onStatusChange }: ProblemItemProps) {
  const isSolved = problem.status === "Solved";
  const isRevision = problem.status === "Revision";

  return (
    <li className="flex items-center gap-3 px-3.5 py-2.5">
      <input
        type="checkbox"
        checked={isSolved}
        onChange={(e) =>
          onStatusChange(e.target.checked ? "Solved" : "Not Started")
        }
        className="h-4 w-4 cursor-pointer rounded border-border accent-neutral-900 dark:border-border-dark dark:accent-white"
        aria-label={`Mark ${problem.name} as solved`}
      />

      <a
        href={problem.leetcodeUrl}
        target="_blank"
        rel="noreferrer"
        className={`flex min-w-0 flex-1 items-center gap-1.5 truncate text-sm hover:underline ${
          isSolved ? "text-muted line-through dark:text-muted-dark" : ""
        }`}
        title={problem.name}
      >
        <span className="truncate">{problem.name}</span>
        <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />
      </a>

      <DifficultyBadge difficulty={problem.difficulty} />

      <select
        className="input h-7 w-[110px] py-0 text-xs"
        value={problem.status}
        onChange={(e) => onStatusChange(e.target.value as ProblemStatus)}
        aria-label="Status"
      >
        <option value="Not Started">Not Started</option>
        <option value="Solved">Solved</option>
        <option value="Revision">Revision</option>
      </select>

      {isRevision && (
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
          title="Needs revision"
        />
      )}
    </li>
  );
}
