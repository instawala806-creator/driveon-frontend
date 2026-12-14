"use client";

import { useCallback, useEffect, useState } from "react";
import { STORAGE_KEYS, clearStore, readStore, writeStore } from "./storage";

/**
 * A seeded, localStorage-backed collection for the frontend demo.
 *
 * Renders with the seed data first (so the prerendered HTML is stable), then
 * swaps in anything the operator has changed in this browser.
 */
export function useCollection(storageKey, seed) {
  const [items, setItems] = useState(seed);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStore(storageKey, null);
    if (Array.isArray(stored)) setItems(stored);
    setReady(true);
  }, [storageKey]);

  /* Stay in sync when another tab or page writes the same key. */
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key && event.key !== storageKey) return;
      const stored = readStore(storageKey, null);
      if (Array.isArray(stored)) setItems(stored);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [storageKey]);

  const persist = useCallback(
    (next) => {
      const value = typeof next === "function" ? next(items) : next;
      setItems(value);
      writeStore(storageKey, value);
      return value;
    },
    [items, storageKey]
  );

  const reset = useCallback(() => {
    clearStore(storageKey);
    setItems(seed);
  }, [storageKey, seed]);

  return { items, setItems: persist, ready, reset };
}

export { STORAGE_KEYS };
