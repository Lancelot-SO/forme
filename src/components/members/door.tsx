import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CtaArrow } from "@/components/cta";
import { routes } from "@/lib/site";

/** The arched "door" card on the plaster wall, shared by the sign-in steps. */
export function Door({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-svh flex-col bg-wine">
      <Image
        src="/images/members-plaster.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="pointer-events-none object-cover"
      />

      <header className="relative flex px-5 pt-6 md:block md:px-gutter md:pt-11 lg:pt-[52px]">
        <Link
          href={routes.home}
          className="whitespace-pre text-[14px] leading-[normal] text-ivory hover:underline"
        >
          {"←  The website"}
        </Link>
      </header>

      <main className="relative flex justify-center px-[clamp(12px,5.09vw,20px)] pb-3.5 pt-[34px] md:px-4 md:pb-6 md:pt-[clamp(40px,11.75vw,98px)] lg:flex-1 lg:items-center lg:py-10">
        <div className="relative flex min-h-[720px] w-full max-w-[560px] flex-col items-center overflow-clip rounded-t-[280px] bg-ivory px-[clamp(16px,6.62vw,26px)] pb-7 pt-[62px] shadow-[0_30px_80px_0_#0f000073] md:min-h-[clamp(720px,105.5vw,880px)] md:px-14 md:pb-10 md:pt-[84px] lg:min-h-[820px] lg:max-w-[620px] lg:rounded-t-[310px] lg:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-2 rounded-t-[268px] md:inset-3 border border-bronze/45 lg:rounded-t-[298px]"
          />
          <p className="relative font-serif text-[26px] leading-[normal] text-wine md:text-[32px]">
            forme
          </p>
          <p className="relative mt-1.5 font-serif text-[13px] italic leading-[normal] text-bronze md:text-[15px]">
            The members’ entrance
          </p>

          <div className="relative mt-[70px] flex w-full flex-col gap-4 md:mt-[clamp(64px,12.8vw,107px)] md:gap-5 lg:mt-[clamp(56px,8.7svh,97px)]">
            {children}
          </div>

          <p className="relative mt-auto pt-10 font-serif text-[12px] italic leading-[normal] text-bronze md:text-[14px]">
            Est. 2027 · Labone, Accra
          </p>
        </div>
      </main>

      <footer className="relative px-5 pb-[26px] text-center text-[12px] leading-[normal] text-sand md:px-gutter md:pb-12 md:text-[13px] lg:pb-[47px] lg:text-right">
        Not a member?{" "}
        <Link href={routes.invitation} className="underline">
          Request an invitation
        </Link>
      </footer>
    </div>
  );
}

export function DoorHeading({
  children,
  ref,
}: {
  children: ReactNode;
  ref?: React.Ref<HTMLHeadingElement>;
}) {
  return (
    <h1
      ref={ref}
      tabIndex={-1}
      className="text-center font-serif text-[clamp(30px,9.67vw,38px)] leading-[normal] md:text-[clamp(28px,6.24vw,52px)] lg:text-[56px] tracking-[-0.015em] text-wine outline-none"
    >
      {children}
    </h1>
  );
}

export function DoorIntro({ children }: { children: ReactNode }) {
  return (
    <p className="text-center text-[14px] font-light leading-[1.6] text-taupe md:text-[15px]">
      {children}
    </p>
  );
}

export function DoorNote({ children }: { children: ReactNode }) {
  return (
    <p className="text-center text-[12px] font-light leading-[1.6] text-taupe">
      {children}
    </p>
  );
}

/** Full-width submit button styled to match the shared <Cta /> link. */
export function DoorButton({
  label,
  disabled,
}: {
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="group flex w-full cursor-pointer items-center bg-wine px-7 py-[18px] text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine disabled:cursor-wait disabled:opacity-70"
    >
      <span className="eyebrow whitespace-nowrap text-[11px] tracking-[0.24em]">
        {label}
      </span>
      <CtaArrow />
    </button>
  );
}
