"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { ENTERED_KEY, entranceBootScript, entranceDue } from "@/lib/entrance";

const setStage = (stage: "opening" | "arrived" | null) => {
  const root = document.documentElement;
  if (stage) root.dataset.entrance = stage;
  else delete root.dataset.entrance;
};

export function Entrance() {
  const started = useRef(false);

  const open = useCallback(() => {
    if (started.current || document.documentElement.dataset.entrance !== "wall") return;
    started.current = true;
    try {
      localStorage.setItem(ENTERED_KEY, "1");
    } catch {
      // Storage can be unavailable (private mode); the entrance simply replays.
    }
    setStage("opening");
  }, []);

  // Arriving at Home from another page of the site (no HTML parse, so the boot
  // script does not run): raise the wall before the first paint, if it is due.
  useLayoutEffect(() => {
    const root = document.documentElement;
    // The router can bring this page back with its state intact, so re-arm.
    started.current = false;
    if (!root.dataset.entrance && entranceDue()) {
      root.dataset.entrance = "wall";
    }
  }, []);

  // Any attempt to move on — scroll, swipe or a key — opens the door too.
  useEffect(() => {
    if (document.documentElement.dataset.entrance !== "wall") return;
    const onKey = (e: KeyboardEvent) => {
      if (["Enter", " ", "ArrowDown", "PageDown", "Escape"].includes(e.key)) open();
    };
    window.addEventListener("wheel", open, { passive: true });
    window.addEventListener("touchmove", open, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", open);
      window.removeEventListener("touchmove", open);
      window.removeEventListener("keydown", onKey);
      // Leaving Home mid-entrance must not leave the next page locked or hidden.
      // Deferred, and only if the overlay is really gone, so that React's
      // development-only effect replay does not cancel the entrance.
      setTimeout(() => {
        if (!document.querySelector(".entrance")) setStage(null);
      }, 0);
    };
  }, [open]);

  return (
    <>
      <script
        // Executes during HTML parsing only; inert when React renders on the client.
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        // Shows the wall on a first visit, or after a spell of inactivity.
        dangerouslySetInnerHTML={{ __html: entranceBootScript }}
      />
      <div
        className="entrance fixed inset-0 z-40 cursor-pointer overflow-clip bg-umber"
        onClick={open}
        onPointerMove={(e) => {
          if (e.buttons === 1) open(); // drag
        }}
      >
        {/* The room behind the wall */}
        <Image
          src="/images/hall.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="pointer-events-none object-cover"
        />
        <div className="absolute inset-0 bg-umber/12" />

        {/* Reception, glimpsed through the keyhole */}
        <div className="entrance-reception absolute">
          <Image
            src="/images/lounge.jpg"
            alt=""
            fill
            sizes="50vw"
            className="pointer-events-none object-cover"
          />
        </div>

        {/* The wall, with the keyhole cut out of it */}
        <div
          className="entrance-wall absolute inset-0"
          onAnimationEnd={(e) => {
            if (e.animationName === "entrance-keyhole") setStage("arrived");
          }}
        >
          <Image
            src="/images/wall.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="pointer-events-none object-cover"
          />
        </div>

        <div className="entrance-words absolute inset-0 text-ivory">
          <p
            className="entrance-line entrance-line-l font-serif"
            aria-hidden
          >
            The city
          </p>
          <p
            className="entrance-line entrance-line-r font-serif italic"
            aria-hidden
          >
            can wait.
          </p>
          <button
            type="button"
            onClick={open}
            className="entrance-hint absolute left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-4"
          >
            <span className="sr-only">The city can wait. </span>
            <span className="eyebrow pl-[0.3em] text-[11px] tracking-[0.3em] whitespace-nowrap">
              Step inside
            </span>
            <span className="entrance-hint-line h-12 w-px bg-ivory/60" />
          </button>
        </div>
      </div>
      <EntranceCleanup />
    </>
  );
}

/** Clears the entrance state once the overlay has faded and the hero has risen. */
function EntranceCleanup() {
  useEffect(() => {
    const root = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new MutationObserver(() => {
      if (root.dataset.entrance === "arrived" && !timer) {
        timer = setTimeout(() => setStage(null), 1000);
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ["data-entrance"] });
    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);
  return null;
}
