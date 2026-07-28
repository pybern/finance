"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { defaultState } from "./defaults";
import type { FinanceState } from "./types";

const STORAGE_KEY = "finance-calculator-v1";

function loadInitialState(): FinanceState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      // Merge over defaults so newly added fields get sensible values.
      return { ...defaultState(), ...(JSON.parse(raw) as FinanceState) };
    }
  } catch {
    // Corrupt or inaccessible storage: fall back to defaults.
  }
  return defaultState();
}

const emptySubscribe = () => () => {};

/** False during SSR and hydration, true once running on the client. */
function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function useFinanceState() {
  const [state, setState] = useState<FinanceState>(loadInitialState);
  const loaded = useHydrated();

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or unavailable; the calculator still works in memory.
    }
  }, [state, loaded]);

  const update = useCallback((patch: Partial<FinanceState>) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback((next: FinanceState) => {
    setState(next);
  }, []);

  return { state, loaded, update, reset };
}
