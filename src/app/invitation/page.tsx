import type { Metadata } from "next";
import { Suspense } from "react";
import { InvitationFlow } from "@/components/invitation/invitation-flow";

export const metadata: Metadata = {
  title: "Request an invitation",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/** `/invitation?circle=founding` is the Founding Circle link: it skips "Your practice". */
export default function InvitationPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    // The standard form is the static shell; the link's variant streams in over it.
    <Suspense fallback={<InvitationFlow />}>
      <FlowForLink searchParams={searchParams} />
    </Suspense>
  );
}

async function FlowForLink({ searchParams }: { searchParams: SearchParams }) {
  const { circle } = await searchParams;
  return <InvitationFlow founding={circle === "founding"} />;
}
