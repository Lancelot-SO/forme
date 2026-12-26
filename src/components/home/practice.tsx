"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Cta } from "@/components/cta";

const disciplines = [
  "Reformer Pilates",
  "Yoga",
  "Mobility & recovery",
  "Breathwork",
  "The Wellness Suite",
];

const intro =
  "Every discipline is taught in a small room, at a slower pace, by faculty who come to Accra for a season at a time.";
const caption = "The reformer, in oak and wine leather.";
const CHANGE_EVERY_MS = 3000;

export function Practice() {
  const [active, setActive] = useState(0);
  const paused = useRef(false);

  // The list steps through the disciplines by itself, and waits while the
  // visitor is pointing at it or tabbing through it.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (paused.current || document.hidden) return;
      setActive((i) => (i + 1) % disciplines.length);
    }, CHANGE_EVERY_MS);
    return () => clearInterval(timer);
  }, []);
  const activate = (i: number) => ({
    "aria-current": i === active ? ("true" as const) : undefined,
    onMouseEnter: () => setActive(i),
    onFocus: () => setActive(i),
    onClick: () => setActive(i),
  });

  return (
    <section
      id="practice"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      {/* Mobile: ruled list above the image. Tablet: list beside a tall image. */}
      <div className="px-gutter py-[72px] md:pb-[68px] md:pt-24 lg:hidden">
        <h2 className="font-serif text-[clamp(34px,10.18vw,40px)] leading-[1.08] tracking-[-0.01em] text-wine md:text-[clamp(40px,6.71vw,56px)] md:leading-[normal] md:tracking-[-0.015em]">
          Feel the difference.
        </h2>
        <p className="mt-5 max-w-[520px] text-[15px] font-light leading-[1.65] text-taupe md:mt-2.5 md:text-[16px]">
          {intro}
        </p>
        <div className="mt-5 grid gap-y-5 md:mt-[67px] md:grid-cols-[400fr_300fr] md:gap-x-[38px]">
          <div className="flex flex-col items-start">
            <ol className="w-full border-t border-line">
              {disciplines.map((name, i) => (
                <li key={name} className="border-b border-line">
                  <button
                    type="button"
                    {...activate(i)}
                    className="flex h-16 w-full cursor-pointer items-center text-left md:h-[71px]"
                  >
                    <span className="w-10 shrink-0 text-[11px] text-bronze md:w-11">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-serif text-[clamp(22px,6.6vw,26px)] leading-[normal] transition-colors md:text-[clamp(24px,3.6vw,30px)] duration-300 ${
                        i === active ? "text-wine" : "text-ink/35"
                      }`}
                    >
                      {name}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <Cta className="mt-10 max-md:hidden" />
          </div>
          <figure className="flex flex-col gap-5 md:gap-3">
            <Image
              src="/images/reformer-detail.jpg"
              alt="A reformer in oak and wine leather"
              width={610}
              height={380}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="h-60 w-full object-cover md:aspect-[3/4] md:h-auto"
            />
            <figcaption className="text-[12px] font-light text-taupe">
              {caption}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Desktop: oversized index */}
      <div className="hidden gap-[clamp(48px,6.95vw,120px)] px-gutter-wide pb-[clamp(80px,8.1vw,140px)] pt-[clamp(96px,9.26vw,160px)] lg:flex">
        <div className="flex w-[40.3%] shrink-0 flex-col gap-6">
          <p className="eyebrow text-[10px] tracking-[0.28em] text-bronze">
            The practice
          </p>
          <h2 className="font-serif text-[clamp(44px,3.94vw,68px)] leading-[1.05] tracking-[-0.015em] text-wine">
            Feel the difference.
          </h2>
          <p className="max-w-[440px] text-[16px] font-light leading-[1.7] text-taupe">
            {intro}
          </p>
          <figure className="flex flex-col gap-3.5 pl-[clamp(0px,6.95vw,120px)] pt-8">
            <Image
              src="/images/reformer-detail.jpg"
              alt="A reformer in oak and wine leather"
              width={610}
              height={380}
              sizes="340px"
              className="h-[240px] w-[340px] max-w-full object-cover"
            />
            <figcaption className="max-w-[300px] text-[13px] font-light leading-[1.5] text-taupe">
              {caption}
            </figcaption>
          </figure>
        </div>

        <div className="flex flex-col items-start gap-[22px] pt-6">
          <ol className="flex flex-col gap-[22px]">
            {disciplines.map((name, i) => {
              const isActive = i === active;
              return (
                <li key={name}>
                  <button
                    type="button"
                    {...activate(i)}
                    className={`flex cursor-pointer flex-col items-start gap-0.5 text-left font-serif text-wine transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-25"
                    }`}
                  >
                    <span className="text-[20px] leading-[normal]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`leading-[1.1] tracking-[-0.015em] transition-[font-size] duration-300 motion-reduce:transition-none ${
                        isActive
                          ? "text-[clamp(36px,3.7vw,64px)]"
                          : "text-[clamp(32px,3.24vw,56px)]"
                      }`}
                    >
                      {name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <Cta className="mt-3" />
        </div>
      </div>
    </section>
  );
}
