import Link from "next/link";
import { routes } from "@/lib/site";

export type LegalSection = {
  title: string;
  body: string;
};

const privacyEmail = "privacy@formewellnessstudio.com.gh";

// Terms of membership and Accessibility have no pages yet; add an href when they exist.
const documents: { label: string; href?: string }[] = [
  { label: "Privacy notice", href: routes.privacy },
  { label: "Terms of membership" },
  { label: "Accessibility" },
];

// Mobile and tablet: a row of pills under the hero. Desktop: a ruled list in the left column.
const itemBase =
  "inline-flex whitespace-nowrap rounded-full border px-3.5 py-2 text-[13px] leading-[normal] lg:flex lg:items-center lg:justify-between lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:bg-transparent lg:px-0 lg:py-4 lg:text-[16px]";
const itemActive = "border-wine bg-wine text-ivory lg:text-wine";
const itemIdle = "border-line text-ink lg:font-light lg:text-taupe";

function LegalIndex({ current }: { current: string }) {
  return (
    <aside className="flex min-w-0 flex-col">
      <nav aria-label="Legal documents" className="w-full lg:max-w-[320px]">
        {/* Mobile: the pills run off the right edge and scroll sideways, as in the design */}
        <ul className="no-scrollbar -mx-gutter flex gap-2 overflow-x-auto px-gutter md:mx-0 md:flex-wrap md:overflow-visible md:px-0 lg:block lg:border-t lg:border-line">
          {documents.map((doc) => {
            const active = doc.label === current;
            const className = `${itemBase} ${active ? itemActive : itemIdle}`;
            const content = (
              <>
                {doc.label}
                {active && (
                  <span aria-hidden className="h-px w-6 bg-[#cd6b86] max-lg:hidden" />
                )}
              </>
            );
            return (
              <li key={doc.label} className="shrink-0">
                {doc.href ? (
                  <Link
                    href={doc.href}
                    aria-current={active ? "page" : undefined}
                    className={className}
                  >
                    {content}
                  </Link>
                ) : (
                  <span className={className}>{content}</span>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Not in the mobile or tablet designs */}
      <div className="flex max-w-[320px] flex-col gap-2 pt-[140px] max-lg:hidden">
        <p className="eyebrow text-[10px] tracking-[0.26em] text-taupe">Questions</p>
        <a
          href={`mailto:${privacyEmail}`}
          className="break-all text-[14px] text-wine underline-offset-4 hover:underline"
        >
          {privacyEmail}
        </a>
        <p className="text-[13px] font-light text-taupe">
          Or ask your concierge on WhatsApp.
        </p>
      </div>
    </aside>
  );
}

export function LegalBody({
  current,
  sections,
}: {
  current: string;
  sections: LegalSection[];
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-y-9 px-gutter-wide pb-[72px] pt-5 md:gap-y-[60px] md:pb-28 lg:grid-cols-[minmax(0,420fr)_minmax(0,768fr)_minmax(0,300fr)] lg:pb-[clamp(96px,9.26vw,160px)] lg:pt-24">
      <LegalIndex current={current} />

      <div className="flex flex-col gap-9 md:gap-11 lg:gap-14">
        {sections.map((section, i) => (
          <section
            key={section.title}
            aria-labelledby={`legal-section-${i + 1}`}
            className="flex flex-col gap-2.5 border-t border-line pt-5 lg:flex-row lg:gap-8 lg:pt-7"
          >
            <p
              aria-hidden
              className="shrink-0 font-serif text-[20px] italic leading-[normal] text-wine lg:w-14 lg:text-[24px]"
            >
              {i + 1}.
            </p>
            <div className="flex min-w-0 flex-col gap-2.5 lg:gap-3.5">
              <h2
                id={`legal-section-${i + 1}`}
                className="font-serif text-[28px] leading-[normal] text-wine md:text-[34px] lg:text-[clamp(26px,1.97vw,34px)] lg:tracking-[-0.005em]"
              >
                {section.title}
              </h2>
              <p className="max-w-[640px] text-[15px] font-light leading-[1.75] text-ink lg:text-[16px]">
                {section.body}
              </p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
