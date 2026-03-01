import { useCallback, useEffect, useState } from "react";

function getStored<T>(key: string, initialValue: T): T {
  if (typeof window === "undefined") return initialValue;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw == null) return initialValue;
    return JSON.parse(raw) as T;
  } catch {
    return initialValue;
  }
}

function setStored<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

/**
 * Type-safe localStorage hook. Returns [value, setValue].
 * setValue accepts T or (prev: T) => T.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const [state, setState] = useState<T>(() => getStored(key, initialValue));

  useEffect(() => {
    setState(getStored(key, initialValue));
  }, [key]);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setState((prev) => {
        const next = typeof value === "function" ? (value as (prev: T) => T)(prev) : value;
        setStored(key, next);
        return next;
      });
    },
    [key]
  );

  useEffect(() => {
    const handleStorage = (e: StorageEvent): void => {
      if (e.key === key && e.newValue != null) {
        try {
          setState(JSON.parse(e.newValue) as T);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [key]);

  return [state, setValue];
}
