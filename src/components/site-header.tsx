"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Cta } from "@/components/cta";
import { mainNav, routes } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Lock page scroll while the menu is open, and let Escape close it.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-header bg-umber/72 backdrop-blur-[12px]">
        <div className="relative flex h-full items-center justify-between px-gutter">
          <Link
            href={routes.home}
            className="flex flex-col items-center gap-1 whitespace-nowrap"
          >
            <span className="font-serif text-[26px] leading-[normal] text-ivory md:text-[30px] lg:text-[clamp(30px,2.3vw,40px)] lg:leading-none">
              forme
            </span>
            <span className="eyebrow text-[8px] tracking-[0.34em] text-sand max-lg:hidden">
              Wellness club · Labone
            </span>
          </Link>

          <nav
            aria-label="Main"
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-9 text-[14px] text-ivory lg:flex"
          >
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="whitespace-nowrap underline-offset-8 decoration-ivory/70 decoration-1 hover:underline aria-[current=page]:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6 lg:gap-9">
            <Link
              href={routes.members}
              className="text-[12px] text-ivory underline-offset-8 decoration-1 hover:underline max-lg:hidden"
            >
              Members
            </Link>
            <Cta variant="ivory" className="max-md:hidden" />
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
              className="cursor-pointer lg:hidden"
            >
              <Image src="/icons/menu.svg" alt="" width={28} height={28} />
            </button>
          </div>
        </div>
        <div
          aria-hidden
          className="scroll-progress absolute inset-x-0 bottom-0 h-px bg-sand/80"
        />
      </header>

      {/* Full-screen menu, mobile and tablet */}
      {open && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-wine lg:hidden"
        >
          <Image
            src="/images/wall.jpg"
            alt=""
            fill
            sizes="100vw"
            className="pointer-events-none object-cover"
          />
          <div className="relative flex h-header shrink-0 items-center justify-between px-gutter">
            <Link
              href={routes.home}
              onClick={close}
              className="font-serif text-[26px] leading-[normal] text-ivory md:text-[30px]"
            >
              forme
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              autoFocus
              className="cursor-pointer"
            >
              <Image src="/icons/close-ivory.svg" alt="" width={28} height={28} />
            </button>
          </div>

          <nav
            aria-label="Menu"
            className="relative flex flex-col items-start px-gutter pt-[clamp(40px,10.1svh,86px)] md:pt-[clamp(48px,11.7svh,140px)]"
          >
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={pathname === item.href ? "page" : undefined}
                className="font-serif text-[clamp(32px,10.18vw,40px)] leading-[1.5] tracking-[-0.01em] whitespace-nowrap text-ivory md:text-[clamp(40px,7.67vw,64px)] md:leading-[1.375]"
              >
                {item.href === routes.corporate ? "Corporate & events" : item.label}
              </Link>
            ))}
            <Link
              href={routes.privacy}
              onClick={close}
              className="mt-6 text-[16px] tracking-[-0.01em] text-ivory md:mt-8 md:text-[18px]"
            >
              Privacy notice
            </Link>
          </nav>

          <div className="relative mt-auto flex flex-col items-start gap-[22px] px-gutter pb-6 pt-10 md:gap-10 md:pb-12 md:pt-12">
            <span onClick={close}>
              <Cta variant="ivory" />
            </span>
            <p className="text-[15px] text-ivory">
              Members ·{" "}
              <Link href={routes.members} onClick={close} className="underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
