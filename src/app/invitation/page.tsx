import type { Metadata } from "next";
import { InvitationFlow } from "@/components/invitation/invitation-flow";

export const metadata: Metadata = {
  title: "Request an invitation",
};

export default function InvitationPage() {
  return <InvitationFlow />;
}
