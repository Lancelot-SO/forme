import Image from "next/image";
import Link from "next/link";
import { stepNumeral } from "@/lib/invitation";
import type { InvitationStep } from "@/lib/invitation";
import { routes } from "@/lib/site";

/**
 * Mobile: not shown (the form carries its own wordmark).
 * Tablet: a 300px photo band with the wordmark and headline.
 * Desktop: the dark left panel, which adds the eyebrow, step indicator and note.
 * `step` equal to `steps.length` means submitted.
 */
export function SidePanel({
  steps,
  step,
}: {
  steps: readonly InvitationStep[];
  step: number;
}) {
  return (
    <aside className="relative hidden h-[clamp(220px,36vw,300px)] flex-col overflow-clip bg-umber px-gutter pb-[clamp(28px,5.6vw,47px)] pt-7 md:flex lg:sticky lg:top-0 lg:h-svh lg:pb-[clamp(32px,6.7svh,75px)] lg:pt-11">
      <Image
        src="/images/hall.jpg"
        alt=""
        fill
        preload
        sizes="(min-width: 1024px) 37vw, 100vw"
        className="pointer-events-none object-cover"
      />
      <div className="absolute inset-0 bg-umber/66 lg:bg-umber/80" />

      <Link
        href={routes.home}
        className="relative self-start font-serif text-[30px] leading-[normal] text-ivory lg:text-[36px]"
      >
        forme
      </Link>

      <p className="eyebrow relative hidden text-[10px] tracking-[0.3em] text-sand lg:mt-[clamp(24px,calc(26svh_-_142px),148px)] lg:block">
        Request an invitation
      </p>
      <p className="relative mt-auto font-serif text-[clamp(28px,5.28vw,44px)] leading-[1.1] tracking-[-0.01em] text-ivory lg:mt-[19px] lg:text-[clamp(30px,2.66vw,46px)]">
        Membership begins
        <br />
        with a conversation.
      </p>

      <ol
        aria-label="Application steps"
        className="relative mt-[clamp(24px,7.8svh,87px)] hidden flex-col lg:flex"
      >
        {steps.map((item, index) => {
          const current = index === step;
          const done = index < step;
          return (
            <li
              key={item.key}
              aria-current={current ? "step" : undefined}
              className={`flex items-center gap-5 border-t border-ivory/20 py-[clamp(10px,1.61svh,18px)] text-ivory ${
                current || done ? "" : "opacity-55"
              }`}
            >
              <span className="w-9 shrink-0 font-serif text-[18px] italic leading-[normal]">
                {stepNumeral(index)}
              </span>
              <span
                className={`text-[16px] leading-[normal] ${
                  current ? "font-normal" : "font-light"
                }`}
              >
                {item.label}
              </span>
              <span className="flex-1" />
              {current && <span className="h-px w-6 shrink-0 bg-[#cd6b86]" />}
              {done && (
                <>
                  <Image
                    src="/icons/invitation-check.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                  <span className="sr-only">Completed</span>
                </>
              )}
            </li>
          );
        })}
      </ol>

      <p className="relative hidden max-w-[420px] text-[13px] font-light leading-[1.6] text-cream lg:mt-auto lg:block lg:pt-6">
        Saved as you go. Your answers are private, and seen only by our
        concierge.
      </p>
    </aside>
  );
}
