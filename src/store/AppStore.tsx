import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { NEETCODE_150 } from "@/lib/neetcode150";
import { STORAGE_KEYS, useLocalStorage } from "@/lib/storage";
import { todayISO } from "@/lib/dates";
import type {
  AppSettings,
  DailyLog,
  FocusState,
  Note,
  Problem,
  ProblemStatus,
} from "@/lib/types";

interface AppStore {
  problems: Problem[];
  setProblemStatus: (id: number, status: ProblemStatus) => void;
  resetProblems: () => void;

  dailyLogs: DailyLog[];
  upsertDailyLog: (log: DailyLog) => void;

  focus: FocusState;
  addFocusSeconds: (seconds: number) => void;

  notes: Note[];
  addNote: (note: Omit<Note, "id" | "createdAt">) => void;
  updateNote: (id: string, patch: Partial<Note>) => void;
  deleteNote: (id: string) => void;

  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;

  resetAll: () => void;
}

const AppStoreContext = createContext<AppStore | null>(null);

function getDefaultSettings(): AppSettings {
  return {
    startDate: todayISO(),
    durationDays: 45,
    theme: "dark",
  };
}

/** Locked challenge start — Aug 3 is Day 1; after midnight Aug 4 is Day 2. */
const LOCKED_START_DATE = "2026-08-03";
const START_LOCK_KEY = "dsa.migrated.lockStart.2026-08-03";

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [problems, setProblems] = useLocalStorage<Problem[]>(
    STORAGE_KEYS.problems,
    () => NEETCODE_150
  );
  const [dailyLogs, setDailyLogs] = useLocalStorage<DailyLog[]>(
    STORAGE_KEYS.dailyLogs,
    []
  );
  const [focus, setFocus] = useLocalStorage<FocusState>(STORAGE_KEYS.focus, {
    totalSeconds: 0,
    byDay: {},
  });
  const [notes, setNotes] = useLocalStorage<Note[]>(STORAGE_KEYS.notes, []);
  const [settings, setSettings] = useLocalStorage<AppSettings>(
    STORAGE_KEYS.settings,
    () => ({ ...getDefaultSettings(), startDate: LOCKED_START_DATE })
  );

  // Keep start date fixed at Aug 3 so midnight does not roll Day 1 forward
  useEffect(() => {
    try {
      if (localStorage.getItem(START_LOCK_KEY)) return;
      setSettings((prev) => ({ ...prev, startDate: LOCKED_START_DATE }));
      localStorage.setItem(START_LOCK_KEY, "1");
    } catch {
      // ignore
    }
  }, [setSettings]);

  // ---------- Theme application ----------
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [settings.theme]);

  // ---------- Problem mutators ----------
  const setProblemStatus = useCallback(
    (id: number, status: ProblemStatus) => {
      setProblems((prev) => {
        const today = todayISO();
        const next = prev.map((p) => {
          if (p.id !== id) return p;
          const wasUnsolved = p.status !== "Solved";
          return {
            ...p,
            status,
            solvedAt:
              status === "Solved"
                ? wasUnsolved
                  ? today
                  : p.solvedAt ?? today
                : status === "Revision"
                ? p.solvedAt ?? today
                : undefined,
          };
        });

        // Sync today's daily log solved count = today's solved problems
        const solvedToday = next.filter(
          (p) => p.status === "Solved" && p.solvedAt === today
        ).length;
        setDailyLogs((logs) => {
          const found = logs.find((l) => l.date === today);
          if (found) {
            return logs.map((l) =>
              l.date === today ? { ...l, problemsSolved: solvedToday } : l
            );
          }
          if (solvedToday === 0) return logs;
          return [
            ...logs,
            {
              date: today,
              problemsSolved: solvedToday,
              studyHours: 0,
              notes: "",
            },
          ];
        });

        return next;
      });
    },
    [setProblems, setDailyLogs]
  );

  const resetProblems = useCallback(() => {
    setProblems(NEETCODE_150);
  }, [setProblems]);

  // ---------- Daily log ----------
  const upsertDailyLog = useCallback(
    (log: DailyLog) => {
      setDailyLogs((prev) => {
        const found = prev.find((l) => l.date === log.date);
        if (found) {
          return prev.map((l) => (l.date === log.date ? { ...l, ...log } : l));
        }
        return [...prev, log];
      });
    },
    [setDailyLogs]
  );

  // ---------- Focus ----------
  const addFocusSeconds = useCallback(
    (seconds: number) => {
      if (seconds <= 0) return;
      const day = todayISO();
      setFocus((prev) => ({
        totalSeconds: prev.totalSeconds + seconds,
        byDay: { ...prev.byDay, [day]: (prev.byDay[day] ?? 0) + seconds },
      }));
    },
    [setFocus]
  );

  // ---------- Notes ----------
  const addNote = useCallback(
    (note: Omit<Note, "id" | "createdAt">) => {
      setNotes((prev) => [
        ...prev,
        {
          ...note,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        },
      ]);
    },
    [setNotes]
  );
  const updateNote = useCallback(
    (id: string, patch: Partial<Note>) => {
      setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)));
    },
    [setNotes]
  );
  const deleteNote = useCallback(
    (id: string) => setNotes((prev) => prev.filter((n) => n.id !== id)),
    [setNotes]
  );

  // ---------- Settings ----------
  const updateSettings = useCallback(
    (patch: Partial<AppSettings>) =>
      setSettings((prev) => ({ ...prev, ...patch })),
    [setSettings]
  );

  const resetAll = useCallback(() => {
    setProblems(NEETCODE_150);
    setDailyLogs([]);
    setFocus({ totalSeconds: 0, byDay: {} });
    setNotes([]);
    setSettings(getDefaultSettings());
  }, [setProblems, setDailyLogs, setFocus, setNotes, setSettings]);

  const value = useMemo<AppStore>(
    () => ({
      problems,
      setProblemStatus,
      resetProblems,
      dailyLogs,
      upsertDailyLog,
      focus,
      addFocusSeconds,
      notes,
      addNote,
      updateNote,
      deleteNote,
      settings,
      updateSettings,
      resetAll,
    }),
    [
      problems,
      setProblemStatus,
      resetProblems,
      dailyLogs,
      upsertDailyLog,
      focus,
      addFocusSeconds,
      notes,
      addNote,
      updateNote,
      deleteNote,
      settings,
      updateSettings,
      resetAll,
    ]
  );

  return (
    <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>
  );
}

export function useAppStore(): AppStore {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error("useAppStore must be used inside <AppStoreProvider>");
  return ctx;
}
