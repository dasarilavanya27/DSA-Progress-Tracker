import { useCallback, useEffect, useState } from "react";

/**
 * Tiny typed wrapper around localStorage with cross-tab + intra-tab sync.
 */
export function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    // Notify same-tab listeners.
    window.dispatchEvent(
      new CustomEvent("local-storage", { detail: { key } })
    );
  } catch {
    // ignore quota / serialization errors
  }
}

export function useLocalStorage<T>(
  key: string,
  initial: T | (() => T)
): [T, (next: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => {
    const fallback =
      typeof initial === "function" ? (initial as () => T)() : initial;
    return loadStorage(key, fallback);
  });

  useEffect(() => {
    const onStorage = (e: StorageEvent | Event) => {
      const target =
        "key" in e ? (e as StorageEvent).key : (e as CustomEvent).detail?.key;
      if (target && target !== key) return;
      setValue(
        loadStorage(
          key,
          typeof initial === "function" ? (initial as () => T)() : initial
        )
      );
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("local-storage", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("local-storage", onStorage);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved =
          typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        saveStorage(key, resolved);
        return resolved;
      });
    },
    [key]
  );

  return [value, update];
}

export const STORAGE_KEYS = {
  problems: "dsa.problems.v1",
  dailyLogs: "dsa.dailyLogs.v1",
  focus: "dsa.focus.v1",
  notes: "dsa.notes.v1",
  settings: "dsa.settings.v1",
} as const;
