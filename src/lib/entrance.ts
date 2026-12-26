/**
 * When the Home entrance (the wall with the keyhole) is shown:
 *  - the first time this browser opens Home, and
 *  - on any later load of Home after the visitor has been inactive for a while.
 */

/** Set once the visitor has stepped through the wall. */
export const ENTERED_KEY = "forme-entered";
/** Time of the visitor's last activity on the site, in ms since the epoch. */
export const LAST_ACTIVE_KEY = "forme-last-active";
/** How long without activity before the entrance returns. */
export const INACTIVE_AFTER_MS = 4 * 60 * 1000;

export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/** True when the entrance is due. Storage being unavailable counts as a first visit. */
export function entranceDue(): boolean {
  try {
    if (window.matchMedia(REDUCED_MOTION).matches) return false;
    if (!localStorage.getItem(ENTERED_KEY)) return true;
    const last = Number(localStorage.getItem(LAST_ACTIVE_KEY));
    return !last || Date.now() - last > INACTIVE_AFTER_MS;
  } catch {
    return true;
  }
}

/** The same rule as a string, for the inline script that runs before first paint. */
export const entranceBootScript = `try{var d=document.documentElement,s=localStorage,t=+s.getItem("${LAST_ACTIVE_KEY}");if(!matchMedia("${REDUCED_MOTION}").matches&&(!s.getItem("${ENTERED_KEY}")||!t||Date.now()-t>${INACTIVE_AFTER_MS}))d.dataset.entrance="wall"}catch(e){}`;
