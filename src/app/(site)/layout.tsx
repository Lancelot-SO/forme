import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/** Marketing pages: sticky header over the page, shared footer revealed from beneath. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {/* Opaque and above the footer, so the footer is uncovered as the page ends. */}
      <main className="relative z-10 flex-1 bg-ivory">{children}</main>
      <SiteFooter />
    </>
  );
}
