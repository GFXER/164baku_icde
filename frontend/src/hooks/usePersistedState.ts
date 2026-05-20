"use client";

import { useState, useEffect, useCallback } from "react";

/**
 * Custom hook that wraps useState with localStorage persistence.
 * Data auto-saves on every state change and auto-loads on mount.
 * Falls back to defaultValue if localStorage is empty or parsing fails.
 */
export function usePersistedState<T>(key: string, defaultValue: T): [T, (val: T | ((prev: T) => T)) => void] {
  const [state, setStateInternal] = useState<T>(() => {
    if (typeof window === "undefined") return defaultValue;
    try {
      const stored = localStorage.getItem(key);
      if (stored !== null) {
        return JSON.parse(stored) as T;
      }
    } catch {
      // Corrupted data — fall back to default
    }
    return defaultValue;
  });

  // Persist to localStorage whenever state changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Storage full or unavailable — silent fail
    }
  }, [key, state]);

  const setState = useCallback((val: T | ((prev: T) => T)) => {
    setStateInternal(val);
  }, []);

  return [state, setState];
}
