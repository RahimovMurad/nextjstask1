"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_EVENT = "techstore-storage";

/**
 * Subscribe to both cross-tab storage events and same-tab custom storage events.
 */
function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

/**
 * Hydration-safe localStorage hook backed by useSyncExternalStore.
 * Returns null on the server and during initial hydration to prevent mismatches.
 */
export function useLocalStorageString(
  key: string
): [string | null, (value: string) => void] {
  const getSnapshot = useCallback((): string | null => {
    if (typeof window === "undefined") {
      return null;
    }
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }, [key]);

  const value = useSyncExternalStore(subscribe, getSnapshot, () => null);

  const setValue = useCallback(
    (nextValue: string) => {
      if (typeof window === "undefined") {
        return;
      }
      try {
        window.localStorage.setItem(key, nextValue);
        window.dispatchEvent(new Event(STORAGE_EVENT));
      } catch {
        // Ignore quota or private-browsing storage errors.
      }
    },
    [key]
  );

  return [value, setValue];
}
