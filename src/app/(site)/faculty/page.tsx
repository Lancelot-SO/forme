import type { Metadata } from "next";
import { FacultyHero } from "@/components/faculty/faculty-hero";
import { FacultyIndex } from "@/components/faculty/faculty-index";

export const metadata: Metadata = {
  title: "Faculty",
  description:
    "International expertise, in residence: teachers from London, Dubai, Copenhagen and Lisbon, at Forme for a season.",
};

export default function FacultyPage() {
  return (
    <>
      <FacultyHero />
      <FacultyIndex />
    </>
  );
}
