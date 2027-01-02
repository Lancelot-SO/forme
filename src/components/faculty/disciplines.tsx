"use client";

import Image from "next/image";
import { useState } from "react";
import { teacherKinds } from "@/lib/teachers";

const disciplines: {
  name: string;
  note?: string;
  src: string;
  alt: string;
}[] = [
  {
    name: "Reformer Pilates",
    src: "/images/reformer-detail.jpg",
    alt: "An oak reformer with wine leather, seen close",
  },
  {
    name: "Mat Pilates",
    src: "/images/hall.jpg",
    alt: "Mats and cushions laid out in the hall",
  },
  {
    name: "Yoga",
    src: "/images/detail-2.jpg",
    alt: "Arched shelves in wine plaster, under the cove light",
  },
  {
    name: "Hot yoga",
    note: "up to 85 min",
    src: "/images/detail-3.jpg",
    alt: "The rose cove light along the ceiling",
  },
  {
    name: "Breathwork",
    src: "/images/lounge.jpg",
    alt: "A curved sofa by the Forme sign in reception",
  },
];

/**
 * What is taught, and the two kinds of teacher. No names until they are announced.
 * Pointing at, focusing or tapping a discipline selects it and shows its image.
 */
export function Disciplines() {
  const [selected, setSelected] = useState(0);

  return (
    <section
      id="faculty"
      aria-labelledby="disciplines-title"
      className="flex flex-col gap-10 px-gutter-wide py-20 lg:flex-row lg:items-start lg:gap-[clamp(40px,4.17vw,72px)] lg:py-[clamp(96px,9.26vw,160px)]"
    >
      <div className="flex min-w-0 flex-col lg:flex-1">
        <h2
          id="disciplines-title"
          className="text-[13px] font-normal leading-[normal] text-taupe"
        >
          What we teach
        </h2>
        <ul className="mt-3.5 md:mt-6">
          {disciplines.map((discipline, i) => (
            <li key={discipline.name} className="border-b border-line">
              <button
                type="button"
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
                onMouseEnter={() => setSelected(i)}
                onFocus={() => setSelected(i)}
                className="flex w-full cursor-pointer flex-wrap items-baseline gap-x-4 py-2 text-left outline-none focus-visible:outline-1 focus-visible:outline-offset-[-1px] focus-visible:outline-bronze md:py-3"
              >
                <span
                  className={`font-serif text-[clamp(30px,10.6vw,44px)] leading-[1.12] transition-colors duration-300 motion-reduce:transition-none md:text-[clamp(52px,7.67vw,64px)] lg:text-[clamp(52px,5.09vw,88px)] ${
                    i === selected ? "text-wine" : "text-[#93806a]"
                  }`}
                >
                  {discipline.name}
                </span>
                {discipline.note && (
                  <span className="text-[12px] leading-[normal] text-taupe">
                    {discipline.note}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] font-light leading-[normal] text-taupe">
          Who is teaching, and when, is shared with members first.
        </p>
      </div>

      <div className="flex w-full flex-col gap-5 lg:w-[clamp(300px,25.46vw,440px)] lg:shrink-0">
        <div className="relative h-[300px] overflow-clip rounded-t-full bg-umber md:h-[420px] lg:aspect-[440/580] lg:h-auto">
          {disciplines.map((discipline, i) => (
            <Image
              key={discipline.src}
              src={discipline.src}
              alt={i === selected ? discipline.alt : ""}
              aria-hidden={i !== selected}
              fill
              sizes="(min-width: 1024px) 26vw, 100vw"
              className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                i === selected ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
        {teacherKinds.map((kind) => (
          <div key={kind.label} className="flex flex-col gap-1.5">
            <p className="eyebrow text-[11px] tracking-[0.16em] text-bronze">
              {kind.label}
            </p>
            <h3 className="font-serif text-[22px] leading-[normal] text-ink">
              {kind.title}
            </h3>
            <p className="text-[14px] font-light leading-[normal] text-taupe">
              {kind.short}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
