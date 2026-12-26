const principles = [
  {
    title: "Refinement",
    body: "Fewer words, finer details. Thin rules, quiet type, and nothing asking for your attention.",
  },
  {
    title: "Embodiment",
    body: "The practice is personal: one body, one person, greeted by the name you prefer.",
  },
  {
    title: "Sanctuary",
    body: "A room you step into. Wine walls, ivory linen, soft light, and nobody else’s names.",
  },
];

export function Philosophy() {
  return (
    <section className="flex flex-col gap-9 px-gutter-wide pb-14 pt-[72px] md:gap-12 md:pb-20 md:pt-[clamp(96px,13.43vw,112px)] lg:gap-[clamp(56px,5.56vw,96px)] lg:py-[clamp(96px,9.26vw,160px)]">
      <h2 className="font-serif text-[clamp(28px,8.65vw,44px)] leading-[1.12] md:text-[clamp(44px,6.24vw,52px)] tracking-[-0.01em] text-wine lg:text-[clamp(36px,3.7vw,64px)] lg:leading-[1.08] lg:tracking-[-0.015em]">
        Forme sits closer to a five-star hotel <br className="max-lg:hidden" />
        than to a gym.
      </h2>

      <div className="grid gap-7 md:grid-cols-3 md:gap-8 lg:gap-0">
        {principles.map((p) => (
          <div
            key={p.title}
            className="flex flex-col gap-2 border-t border-line pt-5 lg:gap-3.5 lg:pr-12 lg:pt-7 lg:not-first:pl-10"
          >
            <h3 className="font-serif text-[26px] md:text-[clamp(26px,3.36vw,28px)] leading-[normal] text-wine lg:text-[clamp(32px,2.55vw,44px)] lg:tracking-[-0.01em]">
              {p.title}
            </h3>
            <p className="text-[14px] font-light leading-[1.65] text-taupe lg:max-w-[400px] lg:text-[15px] lg:leading-[1.7]">
              {p.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
