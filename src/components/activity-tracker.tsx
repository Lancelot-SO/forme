"use client";

import { useEffect } from "react";
import { LAST_ACTIVE_KEY } from "@/lib/entrance";

const EVENTS = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll"];
/** Writing on every mouse move would be wasteful; once every few seconds is enough. */
const WRITE_EVERY_MS = 5000;

/**
 * Remembers when the visitor last did something on the site, so the Home
 * entrance can return after a spell of inactivity (see lib/entrance.ts).
 * Only a timestamp is stored, and only in this browser.
 */
export function ActivityTracker() {
  useEffect(() => {
    let lastWrite = 0;
    const record = () => {
      const now = Date.now();
      if (now - lastWrite < WRITE_EVERY_MS) return;
      lastWrite = now;
      try {
        localStorage.setItem(LAST_ACTIVE_KEY, String(now));
      } catch {
        // Storage can be unavailable (private mode); the entrance simply replays.
      }
    };
    record(); // Arriving on a page counts as activity.
    EVENTS.forEach((e) => window.addEventListener(e, record, { passive: true }));
    return () => EVENTS.forEach((e) => window.removeEventListener(e, record));
  }, []);
  return null;
}
