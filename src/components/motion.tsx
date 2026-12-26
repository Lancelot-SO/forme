"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll reveals for the whole site, without touching the page components.
 *
 * After each navigation it finds headings, text blocks and images that sit
 * below the fold, holds them on a hidden first frame, and plays a short entrance as each one
 * scrolls into view. (Load, hover and scroll-linked motion is CSS: see the
 * "Motion" section of globals.css.)
 * Content above the fold is never hidden, so nothing flashes on load, and
 * nothing is hidden at all without JavaScript or with reduced motion.
 *
 * Opt out for an element and its children with data-mo-skip.
 */

const HEADINGS = "h1, h2, h3";
const BLOCKS = "p, li, blockquote, figcaption, dl > div, [role='row']";
const SKIP =
  "[data-mo-skip], .entrance, .hero-rise, [role='dialog'], form, header";

type Kind = "head" | "up" | "img";

const EASE = "cubic-bezier(0.19, 1, 0.22, 1)";

// The entrances. Each ends on the element's ordinary look and is dropped when
// it finishes, so nothing is left behind on the element.
const entrances: Record<Kind, { frames: Keyframe[]; duration: number }> = {
  up: {
    frames: [
      { opacity: 0, translate: "0 32px" },
      { opacity: 1, translate: "0 0" },
    ],
    duration: 1100,
  },
  head: {
    frames: [
      { opacity: 0, translate: "0 0.45em", clipPath: "inset(0 -0.2em 100% -0.2em)" },
      { opacity: 1, translate: "0 0", clipPath: "inset(-0.3em -0.2em -0.35em -0.2em)" },
    ],
    duration: 1300,
  },
  img: {
    frames: [
      { opacity: 0, translate: "0 48px", clipPath: "inset(100% 0 0 0)" },
      { opacity: 1, translate: "0 0", clipPath: "inset(0 0 0 0)" },
    ],
    duration: 1500,
  },
};

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;

    // Held invisible until they scroll into view. The hold is opacity only: a
    // clipped element has no visible area, so the observer would never see it.
    // Nothing is written to the DOM, so React's markup is left as rendered.
    const waiting = new Map<Element, { hold: Animation; kind: Kind }>();

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left,
          );
        entering.forEach((entry, i) => {
          const held = waiting.get(entry.target);
          observer.unobserve(entry.target);
          if (!held) return;
          waiting.delete(entry.target);
          const { frames, duration } = entrances[held.kind];
          entry.target.animate(frames, {
            duration,
            easing: EASE,
            // Things arriving together come in one after another.
            delay: Math.min(i * 80, 480),
            fill: "backwards",
          });
          held.hold.cancel();
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    const claimed = new Set<Element>();
    const isClaimed = (el: Element) => {
      for (let n: Element | null = el; n; n = n.parentElement)
        if (claimed.has(n)) return true;
      return false;
    };

    const mark = (el: HTMLElement, kind: Kind) => {
      if (el.closest(SKIP) || isClaimed(el)) return;
      const rect = el.getBoundingClientRect();
      // Skip what is not rendered at this width, and what is already on screen.
      if (rect.width === 0 || rect.height === 0) return;
      if (rect.top < window.innerHeight * 0.92) return;
      if (getComputedStyle(el).opacity !== "1") return;
      const hold = el.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "both" });
      hold.pause();
      claimed.add(el);
      waiting.set(el, { hold, kind });
      observer.observe(el);
    };

    const frame = requestAnimationFrame(() => {
      const scope = document.querySelectorAll<HTMLElement>("main, footer");
      scope.forEach((root) => {
        // Images first, so a picture's frame is revealed as one piece.
        root.querySelectorAll<HTMLElement>("img").forEach((img) => {
          const host = img.closest<HTMLElement>("section, footer");
          if (
            host &&
            img.getBoundingClientRect().height >= host.getBoundingClientRect().height * 0.8
          )
            return; // Full-bleed section backgrounds stay put.
          const absolute = getComputedStyle(img).position === "absolute";
          const target = absolute ? img.parentElement : img;
          if (!target || target.matches("section, footer, main")) return;
          if (target.getBoundingClientRect().height > window.innerHeight * 1.3) return;
          mark(target, "img");
        });
        root.querySelectorAll<HTMLElement>(HEADINGS).forEach((el) => mark(el, "head"));
        root.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => mark(el, "up"));
      });
    });

    // Anything the visitor has jumped past (an anchor link, a fast flick) is
    // simply shown, so nothing above the viewport is ever left hidden.
    let ticking = false;
    const releasePassed = () => {
      ticking = false;
      waiting.forEach(({ hold }, el) => {
        if (el.getBoundingClientRect().bottom < 0) {
          observer.unobserve(el);
          hold.cancel();
          waiting.delete(el);
        }
      });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(releasePassed);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      observer.disconnect();
      waiting.forEach(({ hold }) => hold.cancel());
      waiting.clear();
    };
  }, [pathname]);

  return null;
}
