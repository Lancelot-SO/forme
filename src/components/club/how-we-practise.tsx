type Practice = {
  title: string;
  body: string;
  /** Shorter copy used by the mobile and tablet designs, where it differs. */
  bodyTablet?: string;
  format: string;
};

const practices: Practice[] = [
  {
    title: "Reformer Pilates",
    body: "Spring-loaded strength, taught slowly. Small groups of no more than the room allows, or privately.",
    bodyTablet: "Spring-loaded strength, taught slowly. In small groups or privately.",
    format: "Group · Private",
  },
  {
    title: "Yoga",
    body: "Long holds and steady breath in the yoga hall, looking out to the reformers.",
    format: "Group · Private",
  },
  {
    title: "Mobility & recovery",
    body: "Careful, restorative work for joints, back and posture after travel and long days.",
    format: "Group",
  },
  {
    title: "Breathwork",
    body: "A quiet hour under the cove light, for focus or for rest.",
    format: "Group · Private",
  },
  {
    title: "The Wellness Suite",
    body: "A private room, for one guest at a time.",
    format: "By request",
  },
];

export function HowWePractise() {
  return (
    <section className="px-gutter-wide pb-[72px] pt-10 md:pb-24 md:pt-14 lg:pb-[clamp(96px,9.26vw,160px)] lg:pt-0">
      <div className="flex flex-col pb-6 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
        <h2 className="font-serif text-[clamp(28px,8.65vw,44px)] leading-[normal] md:text-[clamp(44px,6.24vw,52px)] tracking-[-0.01em] text-wine lg:text-[clamp(36px,3.7vw,64px)] lg:tracking-[-0.015em]">
          How we practise.
        </h2>
        <p className="text-[12px] leading-[normal] text-bronze lg:text-[10px] lg:font-medium lg:uppercase lg:tracking-[0.26em] lg:text-taupe">
          Group · Private · The Suite
        </p>
      </div>

      <ol className="border-b border-line">
        {practices.map((p, i) => (
          <li
            key={p.title}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-t border-line py-5 lg:grid-cols-[120fr_560fr_560fr_248fr] lg:gap-0 lg:pb-[72px] lg:pt-8"
          >
            <span aria-hidden className="font-serif text-[20px] text-wine max-lg:hidden">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="col-start-1 row-start-1 font-serif text-[clamp(21px,6.62vw,30px)] md:text-[clamp(30px,4.08vw,34px)] leading-[normal] text-wine lg:col-start-auto lg:row-start-auto lg:text-[clamp(28px,2.55vw,44px)] lg:tracking-[-0.01em] lg:whitespace-nowrap">
              {p.title}
            </h3>
            <p className="col-span-2 row-start-2 md:max-w-[520px] text-[14px] font-light leading-[1.65] text-taupe lg:col-span-1 lg:row-start-auto lg:max-w-[480px] lg:pr-6 lg:text-[15px]">
              {p.bodyTablet ? (
                <>
                  <span className="lg:hidden">{p.bodyTablet}</span>
                  <span className="max-lg:hidden">{p.body}</span>
                </>
              ) : (
                p.body
              )}
            </p>
            <p className="eyebrow col-start-2 row-start-1 text-[10px] tracking-[0.22em] whitespace-nowrap text-bronze lg:col-start-auto lg:row-start-auto lg:text-right lg:tracking-[0.24em]">
              {p.format}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
