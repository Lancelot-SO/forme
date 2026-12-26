import type { Metadata } from "next";
import { HouseWalk } from "@/components/spaces/house-walk";
import { Materials } from "@/components/spaces/materials";

export const metadata: Metadata = {
  title: "The spaces",
  description:
    "Walk the house: six rooms at Forme, in the order you’d walk them, and the four materials that carry every room.",
};

export default function SpacesPage() {
  return (
    <>
      <HouseWalk />
      <Materials />
    </>
  );
}
