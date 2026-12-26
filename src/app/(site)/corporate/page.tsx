import type { Metadata } from "next";
import { Enquiry } from "@/components/corporate/enquiry";
import { CorporateHero } from "@/components/corporate/hero";
import { Offerings } from "@/components/corporate/offerings";

export const metadata: Metadata = {
  title: "Corporate & events",
  description:
    "Corporate wellness, bridal mornings, birthday experiences and private buyouts at Forme, arranged with our concierge.",
};

export default function CorporatePage() {
  return (
    <>
      <CorporateHero />
      <Offerings />
      <Enquiry />
    </>
  );
}
