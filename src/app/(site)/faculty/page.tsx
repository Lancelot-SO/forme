import type { Metadata } from "next";
import { FacultyHero } from "@/components/faculty/faculty-hero";
import { Disciplines } from "@/components/faculty/disciplines";

export const metadata: Metadata = {
  title: "Faculty",
  description:
    "Our teachers: world-class instructors in residence, alongside Accra’s very own exceptional trainers.",
};

export default function FacultyPage() {
  return (
    <>
      <FacultyHero />
      <Disciplines />
    </>
  );
}
