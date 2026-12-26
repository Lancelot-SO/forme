export function Founder() {
  return (
    <section className="flex flex-col items-center gap-[18px] px-gutter-wide pb-[88px] pt-10 text-center md:gap-5 md:pb-[120px] lg:gap-6 lg:pb-[clamp(100px,10.4vw,180px)]">
      <div
        aria-hidden
        className="flex size-10 items-center justify-center rounded-full bg-wine font-serif text-[22px] text-ivory md:size-11 md:text-[24px] lg:size-[52px]"
      >
        f
      </div>
      <p className="eyebrow text-[10px] tracking-[0.26em] text-bronze lg:text-taupe">
        From the founder
      </p>
      <blockquote className="max-w-[620px] font-serif text-[clamp(26px,4.32vw,36px)] leading-[1.28] text-wine lg:max-w-none lg:text-[clamp(28px,3vw,52px)] lg:leading-[1.15] lg:tracking-[-0.015em]">
        “We built Forme as the room we couldn’t find in Accra:
        <br className="max-lg:hidden" />{" "}
        <em>quiet, private, and entirely yours.”</em>
      </blockquote>
      {/* Design note carried over from Figma: this quote is placeholder copy. */}
      <p className="text-[10px] font-light text-bronze lg:eyebrow lg:bg-sand lg:px-3 lg:py-1.5 lg:text-[9px] lg:font-medium lg:tracking-[0.22em]">
        Placeholder copy · replace with the founder’s own words
      </p>
    </section>
  );
}
