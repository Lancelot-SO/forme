type Arrival = {
  from: string;
  discipline: string;
  month: string;
  status: "In residence" | "Resident" | "Announced";
};

// Placeholder season. Replace with data from the API once the backend exists.
const arrivals: Arrival[] = [
  { from: "London", discipline: "Reformer Pilates", month: "January", status: "In residence" },
  { from: "Accra", discipline: "Mobility & recovery", month: "All season", status: "Resident" },
  { from: "Dubai", discipline: "Yoga", month: "February", status: "Announced" },
  { from: "Copenhagen", discipline: "Breathwork", month: "April", status: "Announced" },
  { from: "Lisbon", discipline: "Reformer Pilates", month: "May", status: "Announced" },
];

// Mobile: city over "discipline · month", badge at the right edge.
// Tablet: city / discipline / month / badge pushed to the right edge. Desktop: four ruled columns.
const columns =
  "md:grid-cols-[330fr_190fr_98fr_120fr] lg:grid-cols-[520fr_480fr_248fr_240fr]";
const headings = ["From", "Discipline", "Month", "Status"];

export function FacultyBoard() {
  return (
    <section
      id="faculty"
      className="flex flex-col gap-7 px-gutter-wide pb-[72px] pt-14 md:gap-[38px] md:pb-24 md:pt-10 lg:gap-[72px] lg:py-[clamp(96px,9.26vw,160px)]"
    >
      <div className="flex flex-col gap-3 md:gap-3.5 lg:flex-row-reverse lg:items-end lg:justify-between lg:gap-8">
        <h2 className="font-serif text-[clamp(36px,6.24vw,52px)] leading-[1.1] tracking-[-0.01em] text-wine md:leading-[1.08] md:tracking-[-0.015em] lg:text-[clamp(40px,3.7vw,64px)] lg:leading-[1.05]">
          International expertise,
          <br />
          in residence.
        </h2>
        <div className="lg:eyebrow flex flex-col gap-1.5 lg:text-[10px]">
          <p className="eyebrow text-[10px] tracking-[0.28em] text-bronze max-lg:hidden">
            Faculty in residence
          </p>
          <p className="text-[13px] font-light text-taupe md:text-[14px] lg:text-[10px] lg:font-medium lg:tracking-[0.26em]">
            This season
          </p>
        </div>
      </div>

      <div role="table" aria-label="Faculty arrivals this season" className="border-b border-line">
        <div role="row" className={`hidden pb-3.5 lg:grid ${columns}`}>
          {headings.map((h) => (
            <p
              key={h}
              role="columnheader"
              className="eyebrow text-[10px] tracking-[0.26em] text-taupe"
            >
              {h}
            </p>
          ))}
        </div>
        {arrivals.map((row) => {
          const here = row.status !== "Announced";
          return (
            <div
              key={row.from}
              role="row"
              className={`grid grid-cols-[auto_1fr_auto] items-center gap-y-[5px] border-t border-line pb-[15px] pt-[11px] md:gap-y-0 md:py-[17px] lg:py-5 ${columns}`}
            >
              <p
                role="cell"
                className={`font-serif text-[28px] leading-[normal] text-wine max-md:col-span-2 md:text-[36px] lg:text-[clamp(34px,2.55vw,44px)] lg:tracking-[-0.01em] ${
                  here ? "" : "italic"
                }`}
              >
                {row.from}
              </p>
              <p
                role="cell"
                className="text-[12px] text-taupe md:text-[14px] md:text-wine lg:text-[16px] lg:font-light lg:text-ink"
              >
                {row.discipline}
              </p>
              <p
                role="cell"
                className="text-[12px] text-taupe max-md:before:mx-1 max-md:before:content-['·'] md:text-[14px] lg:text-[16px] lg:font-light lg:text-ink"
              >
                {row.month}
              </p>
              <p
                role="cell"
                className="max-lg:justify-self-end max-md:col-start-3 max-md:row-span-2 max-md:row-start-1"
              >
                <span
                  className={`eyebrow inline-block px-2.5 py-1.5 text-[9px] tracking-[0.22em] lg:px-3.5 lg:py-2 lg:text-[10px] lg:tracking-[0.18em] ${
                    here ? "bg-wine text-ivory" : "bg-sand text-bronze"
                  }`}
                >
                  {row.status}
                </span>
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
