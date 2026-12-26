import type { Metadata } from "next";
import { BeyondTheGroup } from "@/components/club/beyond-the-group";
import { ClubHero } from "@/components/club/club-hero";
import { HowWePractise } from "@/components/club/how-we-practise";
import { Philosophy } from "@/components/club/philosophy";

export const metadata: Metadata = {
  title: "The club",
};

export default function ClubPage() {
  return (
    <>
      <ClubHero />
      <Philosophy />
      <HowWePractise />
      <BeyondTheGroup />
    </>
  );
}
