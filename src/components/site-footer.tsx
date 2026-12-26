import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/cta";
import { FooterReveal } from "@/components/footer-reveal";
import { conciergeEmail, mainNav, routes } from "@/lib/site";

const legal = [
  { label: "Privacy notice", href: routes.privacy },
  { label: "Terms of membership", href: routes.privacy },
  { label: "Accessibility", href: routes.privacy },
];

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow text-[10px] tracking-[0.26em] text-sand max-md:mb-[7px]">
      {children}
    </p>
  );
}

const linkClass = "text-[14px] font-light text-ivory hover:underline lg:text-cream";

// Break the address after "formewellness" when the column is narrow, as in the mobile and tablet designs.
const [emailUser, emailDomain] = conciergeEmail.split("@");
const domainBreak = emailDomain.indexOf("wellness") + "wellness".length;

export function SiteFooter() {
  return (
    <footer
      data-site-footer
      // Stays put at the bottom of the screen, behind the page: the last sections
      // slide up off it. If it is taller than the screen it pins by its top instead.
      className="sticky bottom-[min(0px,calc(100svh-var(--footer-h,0px)))] z-0 overflow-clip bg-umber lg:h-[760px]"
    >
      <FooterReveal />
      <Image
        src="/images/hall.jpg"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover opacity-[0.28] lg:opacity-[0.18]"
      />

      <div className="relative flex flex-col items-start gap-[13px] px-gutter pb-[30px] pt-16 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-8 md:gap-y-6 md:pb-[42px] md:pt-20 lg:h-[300px] lg:pb-0 lg:pt-0">
        <p className="font-serif text-[clamp(32px,10.18vw,40px)] leading-[normal] tracking-[-0.01em] text-ivory md:text-[clamp(40px,6.71vw,56px)] md:tracking-[-0.015em] lg:text-[clamp(40px,3.7vw,64px)] lg:leading-none">
          The city <em>can wait.</em>
        </p>
        <Cta variant="ivory" />
      </div>

      <div className="relative mx-gutter border-t border-ivory/20 lg:border-ivory/25" />

      <div className="relative grid grid-cols-[182fr_163fr] gap-y-9 px-gutter pt-[26px] md:grid-cols-[200fr_538fr] md:gap-y-10 md:pt-8 lg:grid-cols-[512px_1fr] lg:pt-0">
        <div className="flex flex-col gap-2.5 max-md:gap-1.5 max-md:leading-[1.286] max-md:order-4 lg:pt-10">
          <ColumnTitle>Labone, Accra</ColumnTitle>
          <p className="text-[14px] font-light text-ivory lg:text-cream">
            A private members’ club
          </p>
        </div>

        <div className="max-md:contents lg:h-[460px] lg:border-l lg:border-ivory/25 lg:pl-10 lg:pt-10">
          <div className="grid grid-cols-[160fr_220fr_158fr] gap-y-10 max-md:contents lg:flex lg:flex-wrap lg:gap-x-[clamp(40px,6.95vw,120px)]">
            <div className="flex flex-col gap-2.5 max-md:gap-1.5 max-md:leading-[1.286] max-md:order-1">
              <ColumnTitle>Visit</ColumnTitle>
              {mainNav.map((item) => (
                <Link key={item.href} href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2.5 max-md:gap-1.5 max-md:leading-[1.286] max-md:order-3">
              <ColumnTitle>Concierge</ColumnTitle>
              <p className="text-[14px] font-light text-ivory lg:text-cream">
                WhatsApp
              </p>
              <a href={`mailto:${conciergeEmail}`} className={linkClass}>
                {emailUser}@{emailDomain.slice(0, domainBreak)}
                <wbr />
                {emailDomain.slice(domainBreak)}
              </a>
            </div>
            <div className="flex flex-col gap-2.5 max-md:gap-1.5 max-md:leading-[1.286] max-md:order-2">
              <ColumnTitle>Legal</ColumnTitle>
              {legal.map((item) => (
                <Link key={item.label} href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="footer-word relative -mb-[0.124em] -ml-1.5 mt-[33vw] select-none px-gutter font-serif text-[43.26vw] leading-none tracking-[-0.04em] md:-mb-[0.1em] md:-ml-3 md:mt-[clamp(56px,18vw,150px)] md:text-[39.57vw] md:tracking-[-0.05em] text-ivory whitespace-nowrap lg:absolute lg:bottom-[-0.184em] lg:left-[calc(var(--gutter)+570px)] lg:m-0 lg:px-0 lg:text-[clamp(120px,22vw,380px)] lg:tracking-[-0.03em]"
      >
        forme
      </p>
    </footer>
  );
}
