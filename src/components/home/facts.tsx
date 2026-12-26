const facts = [
  { figure: "Six", label: "rooms, one quiet house" },
  { figure: "Four", label: "cities our faculty fly in from" },
  { figure: "One", label: "address, in Labone" },
  { figure: "By invitation", label: "only" },
];

export function Facts() {
  return (
    <section aria-label="The club in brief" className="px-gutter-wide pb-2 pt-10 md:pb-0 md:pt-14">
      <dl className="grid md:grid-cols-4">
        {facts.map((fact, i) => (
          <div
            key={fact.figure}
            className={`flex flex-col gap-1 border-b border-line py-4 md:border-t md:py-6 ${
              i === 0 ? "border-t" : "md:border-l md:pl-6"
            }`}
          >
            <dt className="font-serif text-[30px] leading-[normal] tracking-[-0.01em] text-wine lg:text-[40px]">
              {fact.figure}
            </dt>
            <dd className="text-[13px] font-light text-taupe md:text-[14px]">{fact.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
