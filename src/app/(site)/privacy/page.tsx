import type { Metadata } from "next";
import { LegalBody, type LegalSection } from "@/components/legal/legal-body";
import { LegalHero } from "@/components/legal/legal-hero";

export const metadata: Metadata = {
  title: "Privacy notice",
};

// Copy is verbatim from the approved design. Do not edit without legal review.
// The tablet frame abbreviates four clauses; the full wording is shown at every width on purpose,
// so that no visitor gets a shorter privacy notice than another.
const sections: LegalSection[] = [
  {
    title: "Who we are",
    body: "Forme Wellness Club, Labone, Accra, is responsible for the personal information described here. We follow the Data Protection Act, 2012 (Act 843) and are registered with Ghana’s Data Protection Commission.",
  },
  {
    title: "What we collect",
    body: "Your name and preferred name, contact details, nationality, organisation if you share it, how you heard of us, your practice and preferences, your bookings, and anything you tell our concierge.",
  },
  {
    title: "Health information",
    body: "What you share about injuries, conditions, pregnancy, surgery, medication or allergies is used only to keep your sessions safe. It is stored encrypted and seen only by our concierge and the instructors you book with. You can update or remove it at any time.",
  },
  {
    title: "Discretion",
    body: "Members are never named or pictured on our website, app or social channels. You may use an alias at the front desk and on the class list, and calendar entries we send read simply “Forme”. Corporate administrators see usage totals, never anyone’s sessions.",
  },
  {
    title: "How long we keep it",
    body: "We keep your information for as long as you are a member and for up to six years after, unless the law requires otherwise. Applications that do not become memberships are deleted after twelve months.",
  },
  {
    title: "Your rights",
    body: "You can ask to see, correct or delete your information, withdraw consent, or object to how we use it. Write to us and we will reply within 21 days. You may also contact the Data Protection Commission.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <LegalHero
        title="Privacy notice."
        note="Last updated January 2027 · Draft for review by Forme’s legal adviser"
      />
      <LegalBody current="Privacy notice" sections={sections} />
    </>
  );
}
