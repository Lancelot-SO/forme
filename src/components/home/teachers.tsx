import { teacherKinds, teachersLine } from "@/lib/teachers";

export function Teachers() {
  return (
    <section
      id="faculty"
      aria-labelledby="teachers-title"
      className="flex flex-col gap-3 px-gutter-wide pb-[72px] pt-14 md:gap-3.5 md:pb-24 md:pt-10 lg:gap-[72px] lg:py-[clamp(96px,9.26vw,160px)]"
    >
      <div className="flex flex-col gap-3 md:gap-3.5 lg:flex-row-reverse lg:items-end lg:justify-between lg:gap-8">
        <h2
          id="teachers-title"
          className="font-serif text-[clamp(30px,9.16vw,36px)] leading-[1.1] tracking-[-0.01em] text-wine md:text-[clamp(40px,6.24vw,52px)] md:leading-[1.08] md:tracking-[-0.015em] lg:w-[60.5%] lg:text-[clamp(40px,3.7vw,64px)] lg:leading-[1.05]"
        >
          {teachersLine}
        </h2>
        <div className="flex shrink-0 flex-col gap-1.5">
          <p className="eyebrow text-[10px] tracking-[0.28em] text-bronze max-lg:hidden">
            Faculty in residence
          </p>
          <p className="text-[13px] font-light text-taupe md:text-[14px] lg:eyebrow lg:text-[10px] lg:tracking-[0.26em]">
            Our teachers
          </p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:gap-10 lg:gap-24">
        {teacherKinds.map((kind) => (
          <div key={kind.label} className="flex flex-col gap-3 border-t border-line pt-3">
            <p className="eyebrow text-[11px] tracking-[0.16em] text-bronze">
              {kind.label}
            </p>
            <h3 className="font-serif text-[26px] leading-[normal] text-wine lg:text-[clamp(26px,1.97vw,34px)]">
              {kind.title}
            </h3>
            <p className="text-[15px] font-light leading-[23px] text-taupe lg:text-[16px] lg:leading-[25px]">
              {kind.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
