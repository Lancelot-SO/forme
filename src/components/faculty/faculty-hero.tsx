import { teachersLine } from "@/lib/teachers";

export function FacultyHero() {
  return (
    <section className="relative flex flex-col overflow-clip bg-umber">
      {/* Mobile and tablet crops keep the image ratio (cover); the desktop frame stretches it, as designed. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- cropped to the design framing */}
      <img
        src="/images/hall.jpg"
        alt=""
        fetchPriority="high"
        className="pointer-events-none absolute left-[-59.54%] top-[-12%] h-[140%] w-[179.39%] max-w-none object-cover md:left-[-30%] md:top-[-24.92%] md:h-[183.05%] md:w-[140%] lg:left-[-21.43%] lg:top-[-11.11%] lg:h-[222.22%] lg:w-[142.86%] lg:object-fill"
      />
      <div className="absolute inset-0 bg-umber/50" />

      <div className="relative px-gutter pt-[calc(var(--header-h)+clamp(180px,69.2vw,272px))] md:pt-[calc(var(--header-h)+clamp(96px,32.13vw,268px))] lg:pb-[clamp(96px,11.37vw,196px)] lg:pt-[calc(var(--header-h)+clamp(56px,6.25vw,108px))]">
        <p className="eyebrow text-[11px] tracking-[0.26em] text-sand lg:text-[10px] lg:tracking-[0.3em]">
          Faculty
        </p>
        <h1 className="-ml-0.5 mt-3.5 font-serif text-[clamp(36px,11.7vw,46px)] leading-none tracking-[-0.02em] text-ivory md:text-[clamp(38px,9.59vw,80px)] lg:-ml-1.5 lg:mt-6 lg:text-[clamp(44px,6.48vw,112px)] lg:leading-[0.96]">
          Our teachers.
        </h1>
      </div>

      {/* Lower band: plain on mobile and tablet, ruled off by the two hairlines on desktop */}
      <div className="relative border-ivory/30 px-gutter pb-8 pt-[clamp(72px,29.5vw,116px)] md:pb-[clamp(48px,8.63vw,72px)] md:pt-[clamp(120px,22vw,184px)] lg:min-h-[clamp(120px,11.57vw,200px)] lg:border-t lg:pb-10 lg:pt-7">
        <div className="absolute bottom-0 left-[34.72%] top-0 hidden w-px bg-ivory/30 lg:block" />
        <p className="max-w-[460px] text-[13px] font-light leading-[1.6] text-ivory md:text-[15px] lg:max-w-[min(440px,30%)] lg:text-[12px] lg:font-normal lg:uppercase lg:tracking-[0.04em]">
          {teachersLine}
        </p>
      </div>
    </section>
  );
}
