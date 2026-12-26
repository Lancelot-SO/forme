"use client";

import Image from "next/image";
import { useState } from "react";

type Teacher = {
  name: string;
  from: string;
  detail: string;
  bio?: string;
  /** Room image standing in for the portrait until the shoot. */
  src: string;
};

// Placeholder season. Replace with data from the API once the backend exists.
const teachers: Teacher[] = [
  {
    name: "Elena Ross",
    from: "London",
    detail: "Reformer Pilates · In residence · January",
    bio: "Comprehensive reformer certification. Twelve years teaching in London.",
    src: "/images/reformer-detail.jpg",
  },
  {
    name: "Nadia Malik",
    from: "Dubai",
    detail: "Yoga · Announced · February",
    src: "/images/suite.jpg",
  },
  {
    name: "Mara Lind",
    from: "Copenhagen",
    detail: "Breathwork · Announced · April",
    src: "/images/lounge.jpg",
  },
  {
    name: "Inês Costa",
    from: "Lisbon",
    detail: "Reformer Pilates · Announced · May",
    src: "/images/reformer-room.jpg",
  },
  {
    name: "Kofi Asante",
    from: "Accra",
    detail: "Mobility & recovery · Resident · All season",
    src: "/images/hall.jpg",
  },
];

export function FacultyIndex() {
  const [active, setActive] = useState(0);
  const current = teachers[active];

  return (
    <section
      id="faculty"
      aria-labelledby="faculty-index-title"
      className="px-gutter-wide py-16 md:py-[clamp(64px,11.51vw,96px)] lg:pb-[clamp(48px,3.76vw,65px)] lg:pt-[clamp(72px,8.68vw,150px)]"
    >
      <h2
        id="faculty-index-title"
        className="text-[14px] font-normal leading-[normal] text-taupe lg:text-[15px]"
      >
        Teaching this season. <span className="lg:hidden">Tap a name.</span>
        <span className="hidden lg:inline">Hover a name.</span>
      </h2>

      {/* Mobile: card first, names below. From md: names beside the card. */}
      <div className="mt-6 grid gap-x-[clamp(24px,4.8vw,40px)] gap-y-7 md:mt-8 md:grid-cols-[minmax(0,398fr)_minmax(0,300fr)] lg:grid-cols-[minmax(0,980fr)_minmax(0,440fr)] lg:gap-x-[4.57%]">
        <ul>
          {teachers.map((t, i) => {
            const on = i === active;
            return (
              <li key={t.name} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={on}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="flex w-full cursor-pointer items-start gap-[clamp(10px,1.4vw,24px)] py-1.5 text-left md:py-[clamp(5px,0.96vw,8px)] lg:pb-0 lg:pt-[clamp(6px,0.7vw,12px)]"
                >
                  <span
                    className={`whitespace-nowrap font-serif text-[clamp(30px,9.67vw,38px)] leading-[1.33] md:text-[clamp(38px,7.19vw,60px)] tracking-[-0.015em] transition-colors duration-300 motion-reduce:transition-none lg:text-[clamp(40px,6.94vw,120px)] lg:tracking-[-0.03em] ${
                      on ? "text-wine" : "text-ink/16"
                    }`}
                  >
                    {t.name}
                  </span>
                  <span
                    className={`mt-[clamp(14px,2.9vw,50px)] hidden text-[14px] leading-[normal] text-bronze transition-opacity duration-300 motion-reduce:transition-none lg:inline ${
                      on ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {t.from}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div aria-live="polite" className="order-first w-full md:order-none">
          <div className="@container relative aspect-[345/380] overflow-clip rounded-t-full bg-umber md:aspect-[300/400] lg:aspect-[440/580]">
            {teachers.map((t, i) => (
              <Image
                key={t.name}
                src={t.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 26vw, (min-width: 768px) 36vw, 100vw"
                className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-umber/35" />
            <p
              aria-hidden
              className="absolute inset-0 flex items-center justify-center font-serif text-[43.48cqw] italic md:text-[46.67cqw] leading-[normal] text-ivory/90 lg:pb-[5%] lg:text-[clamp(96px,10.42vw,180px)]"
            >
              {current.name.charAt(0)}
            </p>
          </div>
          <h3 className="mt-6 font-serif text-[26px] leading-[normal] text-wine md:text-[28px] lg:mt-8 lg:text-[30px]">
            From {current.from}
          </h3>
          <p className="mt-2 text-[14px] leading-[normal] text-ink lg:mt-2.5 lg:text-[15px]">
            {current.detail}
          </p>
          {current.bio && (
            <p className="mt-2 max-w-[420px] text-[13px] font-light leading-[1.6] text-taupe lg:mt-[11px] lg:text-[14px]">
              {current.bio}
            </p>
          )}
        </div>
      </div>

      <p className="mt-6 text-[11px] font-light md:mt-8 leading-[normal] text-taupe/70 lg:mt-[clamp(48px,5.79vw,100px)] lg:text-[12px]">
        Portraits replace the room images after the shoot. Names are placeholders.
      </p>
    </section>
  );
}
