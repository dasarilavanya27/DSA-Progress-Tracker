export type Difficulty = "Easy" | "Medium" | "Hard";

export type ProblemStatus = "Not Started" | "Solved" | "Revision";

export type Category =
  | "Arrays & Hashing"
  | "Two Pointers"
  | "Sliding Window"
  | "Stack"
  | "Binary Search"
  | "Linked List"
  | "Trees"
  | "Heap"
  | "Graphs"
  | "Backtracking"
  | "Dynamic Programming";

export interface Problem {
  id: number;
  name: string;
  category: Category;
  difficulty: Difficulty;
  leetcodeUrl: string;
  status: ProblemStatus;
  solvedAt?: string; // ISO date when solved
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  problemsSolved: number;
  studyHours: number;
  notes: string;
}

export interface FocusState {
  totalSeconds: number; // all time
  byDay: Record<string, number>; // YYYY-MM-DD -> seconds
}

export interface Note {
  id: string;
  title: string;
  body: string;
  tag: "Pattern" | "Tip" | "Revision";
  createdAt: string;
}

export interface AppSettings {
  startDate: string; // YYYY-MM-DD of challenge start
  durationDays: number;
  theme: "light" | "dark";
}
