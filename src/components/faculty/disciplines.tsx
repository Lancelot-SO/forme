import Image from "next/image";
import { teacherKinds } from "@/lib/teachers";

const disciplines = [
  { name: "Reformer Pilates" },
  { name: "Mat Pilates" },
  { name: "Yoga" },
  { name: "Hot yoga", note: "up to 85 min" },
  { name: "Breathwork" },
];

/** What is taught, and the two kinds of teacher. No names until they are announced. */
export function Disciplines() {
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
            <li
              key={discipline.name}
              className="flex flex-wrap items-baseline gap-x-4 border-b border-line py-2 md:py-3"
            >
              <span
                className={`font-serif text-[clamp(30px,10.6vw,44px)] leading-[1.12] md:text-[clamp(52px,7.67vw,64px)] lg:text-[clamp(52px,5.09vw,88px)] ${
                  i === 0 ? "text-wine" : "text-[#d9cbb2]"
                }`}
              >
                {discipline.name}
              </span>
              {discipline.note && (
                <span className="text-[12px] leading-[normal] text-taupe">
                  {discipline.note}
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] font-light leading-[normal] text-taupe">
          Who is teaching, and when, is shared with members first.
        </p>
      </div>

      <div className="flex w-full flex-col gap-5 lg:w-[clamp(300px,25.46vw,440px)] lg:shrink-0">
        <div className="relative h-[300px] overflow-clip rounded-t-full bg-umber md:h-[420px] lg:aspect-[440/580] lg:h-auto">
          <Image
            src="/images/detail-2.jpg"
            alt="Arched shelves in wine plaster, under the cove light"
            fill
            sizes="(min-width: 1024px) 26vw, 100vw"
            className="object-cover"
          />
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
