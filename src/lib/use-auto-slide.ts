import { type RefObject, useEffect } from "react";

/**
 * Advances a sideways scroller to its next panel every few seconds, and
 * returns to the start after the last one.
 *
 * It waits while the scroller is off screen, while a mouse is over it, and for
 * a few seconds after the visitor scrolls, drags or swipes it themselves. It
 * does nothing for visitors who ask for reduced motion.
 */
export function useAutoSlide(
  ref: RefObject<HTMLElement | null>,
  { interval = 3500, resumeAfter = 6000 } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    let hovering = false;
    let pausedUntil = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.35 },
    );
    observer.observe(el);

    const pause = () => {
      pausedUntil = Date.now() + resumeAfter;
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };
    el.addEventListener("pointerdown", pause, { passive: true });
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("wheel", pause, { passive: true });
    el.addEventListener("keydown", pause);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    const timer = setInterval(() => {
      if (!visible || hovering || document.hidden || Date.now() < pausedUntil) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 4) return; // Not scrollable (or not shown) at this width.
      if (el.scrollLeft >= max - 4) {
        el.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      const origin = el.getBoundingClientRect().left;
      const starts = Array.from(el.children, (child) =>
        child.getBoundingClientRect().left - origin + el.scrollLeft - pad,
      );
      const next = starts.find((left) => left > el.scrollLeft + 8);
      el.scrollTo({ left: Math.min(next ?? max, max), behavior: "smooth" });
    }, interval);

    return () => {
      clearInterval(timer);
      observer.disconnect();
      el.removeEventListener("pointerdown", pause);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("wheel", pause);
      el.removeEventListener("keydown", pause);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref, interval, resumeAfter]);
}
