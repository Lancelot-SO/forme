"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Five pictures share five places: one large frame and (on desktop) four small
// tiles. Whichever picture is active sits in the large frame, and the active
// picture keeps changing: every few seconds the next tile trades places with it.
const pictures = [
  {
    src: "/images/lounge.jpg",
    alt: "The lounge: a curved sofa and a door onto the hall",
  },
  { src: "/images/suite.jpg", alt: "The Wellness Suite, lamplit" },
  { src: "/images/detail-2.jpg", alt: "A detail of the club" },
  { src: "/images/detail-3.jpg", alt: "A detail of the club" },
  { src: "/images/detail-4.jpg", alt: "A detail of the club" },
];

const CHANGE_EVERY_MS = 3500;

/** All five pictures stacked in one place; only the one that belongs there is visible. */
function Slot({ picture, sizes, eager }: { picture: number; sizes: string; eager?: boolean }) {
  return (
    <>
      {pictures.map((p, i) => (
        <Image
          key={p.src}
          src={p.src}
          alt={i === picture ? p.alt : ""}
          aria-hidden={i !== picture}
          fill
          sizes={sizes}
          loading={eager && i === picture ? "eager" : "lazy"}
          className={`pointer-events-none object-cover transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
            i === picture ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}

export function Arranged() {
  // places[0] is the large frame; places[1..4] are the tiles. Values index `pictures`.
  const [places, setPlaces] = useState([0, 1, 2, 3, 4]);
  const nextTile = useRef(1);
  const paused = useRef(false);

  const promote = (tile: number) =>
    setPlaces((current) => {
      const next = [...current];
      [next[0], next[tile]] = [next[tile], next[0]];
      return next;
    });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (paused.current || document.hidden) return;
      promote(nextTile.current);
      nextTile.current = (nextTile.current % 4) + 1;
    }, CHANGE_EVERY_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="flex flex-col gap-5 px-gutter-wide pb-[72px] pt-14 md:gap-7 md:pb-24 md:pt-10 lg:gap-14 lg:pb-[clamp(96px,9.26vw,160px)] lg:pt-[60px]">
      <h2 className="font-serif text-[clamp(28px,8.14vw,32px)] leading-[1.16] tracking-[-0.005em] text-wine md:text-[clamp(30px,5.28vw,44px)] md:leading-[1.14] md:tracking-[-0.01em] lg:text-[clamp(32px,3.24vw,56px)] lg:leading-[1.1] lg:tracking-[-0.015em]">
        <span className="lg:pl-[34.95%] lg:whitespace-nowrap">
          We arrange every detail,
        </span>
        <br className="max-lg:hidden" />{" "}
        <span className="lg:whitespace-nowrap">
          from the first conversation to the
        </span>
        <br className="max-lg:hidden" />{" "}
        <span className="lg:whitespace-nowrap">morning you first walk in.</span>
      </h2>

      <div
        className="flex flex-col gap-5 md:gap-7 lg:flex-row lg:items-end lg:gap-6"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
      >
        {/* The large frame always holds the active picture */}
        <div className="relative aspect-[345/260] w-full overflow-clip bg-linen md:aspect-[738/440] lg:aspect-[560/600] lg:w-[37.63%] lg:max-w-[560px]">
          <Slot picture={places[0]} sizes="(min-width: 1024px) 38vw, 100vw" />
        </div>

        {/* The four tiles, desktop only. Choosing one makes it the active picture. */}
        <div className="hidden w-fit shrink-0 grid-cols-2 gap-2 lg:grid">
          {[1, 2, 3, 4].map((tile) => (
            <button
              key={tile}
              type="button"
              onClick={() => promote(tile)}
              aria-label={`Show this picture larger: ${pictures[places[tile]].alt}`}
              className="cursor-pointer bg-linen p-[clamp(12px,1.39vw,24px)]"
            >
              <span className="relative block size-[clamp(110px,8.68vw,150px)] overflow-clip">
                <Slot picture={places[tile]} sizes="150px" />
              </span>
            </button>
          ))}
        </div>

        <p className="max-w-[349px] text-[15px] font-light leading-[1.65] text-taupe md:text-[16px] lg:max-w-[360px] lg:text-[14px] lg:leading-[1.7]">
          Your concierge knows your name, your practice and how you take your
          matcha.
        </p>
      </div>
    </section>
  );
}
