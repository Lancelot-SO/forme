import Image from "next/image";

const offerings = [
  {
    title: "Corporate wellness",
    body: "Wellness for your team, arranged privately with our concierge.",
    tag: "For organisations",
    image: "/images/hall.jpg",
  },
  {
    title: "Bridal mornings",
    body: "A slow morning for the bride and up to eight guests: a private class, the matcha bar, the lounge.",
    tag: "6–8 guests",
    image: "/images/matcha.jpg",
  },
  {
    title: "Birthday experiences",
    body: "A private class and the lounge for an afternoon, arranged around the person being celebrated.",
    tag: "6–10 guests",
    image: "/images/suite.jpg",
  },
  {
    title: "The studio, held for you",
    body: "The whole house, closed to everyone else for a morning or an evening.",
    tag: "Private buyout",
    image: "/images/lounge.jpg",
  },
];

export function Offerings() {
  return (
    <section
      aria-labelledby="offerings-title"
      className="px-gutter-wide py-16 md:py-24 lg:pb-[clamp(88px,8.1vw,140px)] lg:pt-[clamp(96px,9.26vw,160px)]"
    >
      <div className="flex flex-col pb-6 lg:flex-row lg:items-end lg:justify-between lg:pb-12">
        <h2
          id="offerings-title"
          className="font-serif text-[36px] leading-[normal] tracking-[-0.015em] text-wine md:text-[min(6.71vw,56px)] lg:text-[clamp(40px,3.7vw,64px)]"
        >
          Ways to gather.
        </h2>
        <p className="text-[12px] leading-[normal] text-bronze lg:text-[10px] lg:font-medium lg:uppercase lg:tracking-[0.26em] lg:text-taupe">
          Members-only packages · no public prices
        </p>
      </div>

      <ul className="lg:border-b lg:border-line">
        {offerings.map((o) => (
          <li
            key={o.title}
            className="flex flex-col gap-3.5 border-t border-line py-6 md:flex-row md:items-center md:gap-8 lg:justify-between lg:gap-6 lg:py-7"
          >
            <div className="relative aspect-[345/200] w-full shrink-0 md:aspect-[240/160] md:w-[32.52%] md:max-w-[240px] lg:aspect-[280/180] lg:w-[18.82%] lg:max-w-[280px]">
              <Image
                src={o.image}
                alt=""
                fill
                sizes="(min-width: 768px) 280px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex min-w-0 flex-col gap-2 lg:w-[43.01%] lg:gap-2.5">
              {/* Mobile and tablet: the tag sits above the title. Desktop: it is the third column. */}
              <p className="eyebrow text-[10px] tracking-[0.22em] text-bronze lg:hidden">
                {o.tag}
              </p>
              <h3 className="font-serif text-[26px] leading-[normal] text-wine md:text-[32px] lg:text-[clamp(30px,2.31vw,40px)] lg:tracking-[-0.01em]">
                {o.title}
              </h3>
              <p className="max-w-[466px] text-[14px] font-light leading-[1.65] text-taupe lg:max-w-[560px] lg:text-[15px] lg:leading-[1.7]">
                {o.body}
              </p>
            </div>
            <p className="eyebrow text-[10px] tracking-[0.24em] text-bronze max-lg:hidden lg:w-[17.47%] lg:text-right">
              {o.tag}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
