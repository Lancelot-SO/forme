type LegalHeroProps = {
  title: string;
  note: string;
};

export function LegalHero({ title, note }: LegalHeroProps) {
  return (
    <section className="relative flex flex-col gap-4 bg-linen px-gutter-wide pb-12 pt-[calc(var(--header-h)+56px)] md:pb-[72px] md:pt-[calc(var(--header-h)+100px)] lg:gap-5 lg:pb-24 lg:pt-[calc(var(--header-h)+clamp(48px,6.25vw,108px))]">
      {/* Desktop only: solid backing so the translucent fixed header reads opaque at the top of legal pages */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-header bg-umber max-lg:hidden"
      />
      <p className="eyebrow text-[11px] tracking-[0.26em] text-bronze lg:text-[10px] lg:tracking-[0.3em]">
        Legal
      </p>
      <h1 className="font-serif text-[clamp(40px,13.23vw,52px)] leading-[normal] tracking-[-0.02em] text-wine md:text-[min(10.55vw,88px)] lg:text-[clamp(44px,5.56vw,96px)]">
        {title}
      </h1>
      <p className="text-[13px] font-light text-taupe">{note}</p>
    </section>
  );
}
