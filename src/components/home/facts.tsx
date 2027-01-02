const facts = [
  { figure: "Three", label: "rooms to train in, one quiet house" },
  { figure: "Every level", label: "from your first class to advanced" },
  { figure: "One", label: "address, in Labone" },
  { figure: "By invitation", label: "only" },
];

export function Facts() {
  return (
    <section aria-label="The club in brief" className="px-gutter-wide pb-2 pt-10 md:pb-0 md:pt-14">
      <dl className="grid md:grid-cols-4 md:items-stretch">
        {facts.map((fact, i) => (
          <div
            key={fact.figure}
            className={`flex min-w-0 flex-col gap-1 border-b border-line py-4 md:border-t md:py-6 ${
              i === 0 ? "border-t" : "md:border-l md:pl-6"
            }`}
          >
            <dt className="font-serif text-[30px] leading-[normal] tracking-[-0.01em] whitespace-nowrap text-wine md:text-[clamp(22px,3.1vw,26px)] lg:text-[clamp(30px,2.32vw,40px)]">
              {fact.figure}
            </dt>
            <dd className="text-[13px] font-light text-taupe md:pr-4 md:text-[14px]">{fact.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
