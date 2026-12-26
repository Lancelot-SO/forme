"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { routes } from "@/lib/site";

/** Pre-opening announcement. Remove from the hero once the club has opened. */
export function LaunchStrip() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="absolute inset-x-0 top-header z-10 flex min-h-12 items-center gap-4 lg:min-h-10 bg-sand px-gutter py-3 text-wine">
      <p className="text-[12px] leading-tight md:hidden">
        Opening January 2027 · Applications open
      </p>
      <p className="font-serif text-[15px] italic leading-none max-md:hidden">
        Opening
      </p>
      <p className="text-[13px] leading-tight max-md:hidden">
        January 2027 · Applications for founding membership are open
      </p>
      <span className="flex-1" />
      <Link
        href={routes.invitation}
        className="eyebrow text-[10px] tracking-[0.24em] whitespace-nowrap"
      >
        Request<span className="max-lg:hidden"> an invitation</span>
      </Link>
      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setDismissed(true)}
        className="shrink-0 cursor-pointer max-lg:hidden"
      >
        <Image src="/icons/close.svg" alt="" width={14} height={14} />
      </button>
    </div>
  );
}
