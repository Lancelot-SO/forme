import { conciergeEmail } from "@/lib/site";
import { EnquiryForm } from "./enquiry-form";

export function Enquiry() {
  return (
    <section
      id="enquire"
      aria-labelledby="enquiry-title"
      className="grid gap-y-6 bg-linen px-gutter-wide pb-20 pt-16 md:gap-y-7 md:pb-28 md:pt-24 lg:grid-cols-[minmax(0,520fr)_minmax(0,848fr)] lg:gap-x-[clamp(48px,6.94vw,120px)] lg:pb-[clamp(96px,9.26vw,160px)] lg:pt-[clamp(88px,8.1vw,140px)]"
    >
      <div className="flex flex-col items-start gap-6 md:gap-7 lg:gap-6">
        <p className="eyebrow text-[11px] tracking-[0.26em] text-bronze lg:text-[10px] lg:tracking-[0.28em]">
          Enquire
        </p>
        <h2
          id="enquiry-title"
          className="font-serif text-[36px] leading-[1.08] tracking-[-0.01em] text-wine md:text-[min(6.24vw,52px)] lg:text-[clamp(36px,3.24vw,56px)] lg:tracking-[-0.015em]"
        >
          Tell us what
          <br />
          you have in mind.
        </h2>
        <p className="max-w-[520px] text-[15px] font-light leading-[1.65] text-taupe lg:max-w-[420px] lg:leading-[1.7]">
          Our concierge replies within one working day, by email or WhatsApp,
          and will suggest a time to talk.
        </p>
        {/* The mobile and tablet designs drop the address here; it stays in the footer. */}
        <a
          href={`mailto:${conciergeEmail}`}
          className="break-all text-[15px] text-wine underline-offset-4 hover:underline max-lg:hidden"
        >
          {conciergeEmail}
        </a>
      </div>

      <EnquiryForm />
    </section>
  );
}
