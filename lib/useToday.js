"use client";

import { useEffect, useState } from "react";
import { addDays, toDateInputValue } from "./utils";

/**
 * Today's date as a "YYYY-MM-DD" string, resolved after mount.
 *
 * Cache Components prerenders client components on the server and rejects
 * clock reads during render, so the value starts as null and arrives on the
 * first effect. Callers should treat null as "not known yet".
 */
export function useToday() {
  const [today, setToday] = useState(null);

  useEffect(() => {
    setToday(toDateInputValue(new Date()));
  }, []);

  return today;
}

/** Default pickup / return pair: tomorrow, returning three days later. */
export function useDefaultDates(offsetStart = 1, span = 3) {
  const [dates, setDates] = useState({ start: "", end: "" });

  useEffect(() => {
    const now = new Date();
    setDates({
      start: toDateInputValue(addDays(now, offsetStart)),
      end: toDateInputValue(addDays(now, offsetStart + span)),
    });
  }, [offsetStart, span]);

  return dates;
}
