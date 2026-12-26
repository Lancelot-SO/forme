import Image from "next/image";

export function CorporateHero() {
  return (
    <section className="relative flex min-h-[600px] flex-col overflow-clip bg-umber md:min-h-[min(91.13vw,760px)] lg:min-h-[clamp(520px,43.98vw,760px)]">
      {/* Mobile and tablet: undistorted crops of the lower-right of the render.
          Desktop: the design stretches that crop across the band. */}
      <div className="pointer-events-none absolute left-[-81.9%] top-[-20%] h-[150%] w-[181.9%] md:left-[-50%] md:top-[-42.89%] md:h-[207.24%] md:w-[150%] lg:left-[-72.41%] lg:top-[-100%] lg:h-[238.1%] lg:w-[172.41%]">
        <Image
          src="/images/reformer-room.jpg"
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 173vw, (min-width: 768px) 150vw, 182vw"
          className="object-cover lg:object-fill"
        />
      </div>
      <div className="absolute inset-0 bg-umber/50" />

      <div className="relative flex flex-1 flex-col justify-end px-gutter pb-6 pt-[calc(var(--header-h)+48px)] lg:justify-start lg:pb-[clamp(48px,5.15vw,89px)] lg:pt-[calc(var(--header-h)+clamp(48px,6.25vw,108px))]">
        <p className="eyebrow text-[11px] tracking-[0.26em] text-sand lg:text-[10px] lg:tracking-[0.3em]">
          Corporate &amp; events
        </p>
        <h1 className="-ml-0.5 mt-3.5 font-serif text-[clamp(38px,11.7vw,46px)] leading-none tracking-[-0.02em] text-ivory md:whitespace-nowrap md:text-[min(9.59vw,80px)] lg:-ml-1.5 lg:mt-[23px] lg:text-[clamp(40px,6.48vw,112px)] lg:leading-[0.96]">
          For teams, occasions
          <br />
          and the whole studio.
        </h1>
      </div>

      {/* Desktop: lower band, ruled off by the two hairlines. Mobile and tablet: a plain caption under the headline. */}
      <div className="relative grid lg:min-h-[clamp(120px,11.57vw,200px)] lg:grid-cols-[minmax(0,600fr)_minmax(0,1128fr)] lg:border-t lg:border-ivory/30">
        <div className="px-gutter pb-8 md:pb-[72px] lg:border-r lg:border-ivory/30 lg:py-7 lg:pr-0">
          <p className="max-w-[460px] text-[13px] font-light leading-[1.6] text-ivory md:text-[15px] lg:max-w-[440px] lg:text-[12px] lg:font-normal lg:uppercase lg:tracking-[0.04em]">
            Every enquiry goes to our concierge, who replies personally.
          </p>
        </div>
      </div>
    </section>
  );
}
