import { Arranged } from "@/components/home/arranged";
import { Entrance } from "@/components/home/entrance";
import { Facts } from "@/components/home/facts";
import { Hero } from "@/components/home/hero";
import { Practice } from "@/components/home/practice";
import { Teachers } from "@/components/home/teachers";
import { WalkTheHouse } from "@/components/home/walk-the-house";

export default function HomePage() {
  return (
    <>
      <Entrance />
      <Hero />
      <Facts />
      <Practice />
      <WalkTheHouse />
      <Teachers />
      <Arranged />
    </>
  );
}
