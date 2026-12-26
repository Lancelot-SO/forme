import { Cta } from "@/components/cta";

const offers = [
  {
    title: "Private sessions",
    body: "One-to-one, with the teacher of your choosing.",
  },
  {
    title: "The Wellness Suite",
    body: "A private room for one guest, arranged around you.",
  },
  {
    title: "Guests",
    body: "Bring someone you’d like to share it with, now and then.",
  },
];

/** Linen band below desktop (stacked on mobile, three columns on tablet); umber band with a ruled list on desktop. */
export function BeyondTheGroup() {
  return (
    <section className="flex flex-col gap-6 bg-linen px-gutter-wide pb-[72px] pt-16 md:gap-8 md:pb-28 md:pt-24 lg:grid lg:grid-cols-[minmax(0,640fr)_minmax(0,728fr)] lg:gap-x-[clamp(40px,6.94vw,120px)] lg:bg-umber lg:py-[clamp(88px,8.1vw,140px)]">
      <div className="flex flex-col gap-6 md:gap-8 lg:gap-7">
        <p className="eyebrow text-[11px] tracking-[0.26em] text-bronze lg:text-[10px] lg:tracking-[0.28em] lg:text-sand">
          Beyond the group
        </p>
        <h2 className="font-serif text-[clamp(28px,8.65vw,44px)] leading-[1.1] md:text-[clamp(44px,6.24vw,52px)] tracking-[-0.01em] text-wine lg:text-[clamp(36px,3.7vw,64px)] lg:leading-[1.08] lg:tracking-[-0.015em] lg:text-ivory">
          Private sessions <br className="max-lg:hidden" />
          <span className="lg:whitespace-nowrap">and the Wellness Suite.</span>
        </h2>
      </div>

      <div className="flex flex-col items-start gap-6 md:gap-8 lg:gap-0">
        <div className="grid w-full gap-6 md:grid-cols-3 md:gap-8 lg:block">
          {offers.map((o) => (
            <div
              key={o.title}
              className="flex flex-col gap-2 lg:gap-2.5 lg:border-t lg:border-ivory/20 lg:py-[26px]"
            >
              <h3 className="font-serif text-[24px] md:text-[clamp(24px,3.12vw,26px)] leading-[normal] text-wine lg:text-[28px] lg:text-ivory">
                {o.title}
              </h3>
              <p className="text-[14px] font-light leading-[1.65] text-taupe lg:max-w-[600px] lg:text-[15px] lg:text-cream">
                {o.body}
              </p>
            </div>
          ))}
        </div>
        <Cta
          variant="wine"
          label="Request an invitation"
          className="lg:mt-7 lg:bg-ivory lg:text-wine"
        />
      </div>
    </section>
  );
}
