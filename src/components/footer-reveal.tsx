"use client";

import { useEffect } from "react";

/**
 * Publishes the footer's height as --footer-h so the footer can sit still
 * behind the page while the last sections slide up off it (see SiteFooter).
 * The height is only needed when the footer is taller than the screen.
 */
export function FooterReveal() {
  useEffect(() => {
    const footer = document.querySelector<HTMLElement>("[data-site-footer]");
    if (!footer) return;
    const publish = () =>
      document.documentElement.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  return null;
}
