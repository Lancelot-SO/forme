import type { Metadata } from "next";
import { MembersFlow } from "@/components/members/members-flow";

export const metadata: Metadata = {
  title: "Members",
};

export default function MembersPage() {
  return <MembersFlow />;
}
