import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/cta";
import { LaunchStrip } from "@/components/launch-strip";
import { routes } from "@/lib/site";

const steps = [
  {
    title: "Request an invitation",
    body: "A short application and our health declaration.",
  },
  {
    title: "A conversation",
    body: "Your concierge replies within two hours, by name.",
  },
  { title: "A private tour", body: "Once your application is accepted." },
  { title: "Your member code", body: "Book from your first day." },
];

/** `id` names the heading: the card is rendered twice, once per layout. */
function MembershipCard({ id, className = "" }: { id: string; className?: string }) {
  return (
    <aside
      className={`flex flex-col gap-3.5 bg-ivory p-8 ${className}`}
      aria-labelledby={id}
    >
      <p className="text-[12px] font-medium text-bronze">By invitation</p>
      <h2
        id={id}
        className="max-w-[332px] font-serif text-[34px] leading-[1.1] text-wine"
      >
        How membership begins.
      </h2>
      <ol className="flex flex-col gap-3.5">
        {steps.map((step) => (
          <li
            key={step.title}
            className="flex flex-col gap-0.5 border-t border-line pt-3"
          >
            <span className="font-serif text-[19px] text-wine">{step.title}</span>
            <span className="text-[13px] font-light text-taupe">{step.body}</span>
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-1.5 rounded-[4px] bg-linen p-4">
        <p className="text-[12px] font-medium text-bronze">Founding Circle</p>
        <p className="text-[13px] font-light text-taupe">
          Invited personally, with no application: invitation, conversation,
          private tour, member code.
        </p>
      </div>
      <Cta className="w-full" />
      <p className="text-[12px] font-light text-taupe">
        Corporate or an event?{" "}
        <Link href={routes.corporate} className="hover:underline">
          Write to our concierge.
        </Link>
      </p>
    </aside>
  );
}

export function Hero() {
  return (
    <>
    <section
      id="top"
      className="relative flex flex-col overflow-clip bg-umber max-lg:min-h-svh lg:h-svh lg:max-h-[1117px] lg:min-h-[860px]"
    >
      <Image
        src="/images/hall.jpg"
        alt="The hall at Forme: reformers in wine plaster under rose cove light"
        fill
        preload
        sizes="100vw"
        className="pointer-events-none object-cover"
      />
      <div className="absolute inset-0 bg-umber/50 lg:bg-umber/42" />

      <div className="hero-rise">
        <LaunchStrip />
      </div>

      {/* Mobile and tablet: a single bottom-anchored column; the membership card follows below */}
      <div className="hero-rise relative flex flex-1 flex-col justify-end px-gutter pb-[18px] pt-[calc(var(--header-h)+72px)] md:pb-[38px] md:pt-[calc(var(--header-h)+120px)] lg:hidden">
        <p className="eyebrow text-[11px] tracking-[0.26em] text-sand">
          Forme · A private wellness club
        </p>
        <h1 className="-ml-0.5 mt-3.5 font-serif text-[clamp(52px,17.3vw,68px)] leading-[0.96] tracking-[-0.02em] text-ivory md:-ml-1 md:mt-[18px] md:text-[clamp(56px,13.43vw,112px)] md:leading-[0.94] md:tracking-[-0.03em]">
          Inside,
          <br />
          <em>it’s quiet.</em>
        </h1>
        <p className="mt-[clamp(40px,15.6vw,62px)] max-w-[300px] text-[15px] font-light leading-[1.6] text-ivory md:mt-[clamp(40px,9.35vw,78px)] md:max-w-[380px] md:text-[17px]">
          For anyone ready to invest in themselves: wherever you are in your
          wellness journey, we meet you there.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-9">
          <Cta variant="ivory" />
          <p className="text-[13px] font-light text-sand max-md:hidden">
            Your concierge replies within two hours, by name.
          </p>
        </div>
        <div className="mt-7 flex items-center justify-between border-t border-ivory/30 pt-3.5 md:mt-[clamp(40px,9.35vw,78px)] md:pt-5">
          <p className="font-serif text-[22px] leading-[normal] text-ivory md:text-[26px]">
            Est. 2027
          </p>
          <p className="eyebrow text-[11px] tracking-[0.24em] text-ivory">
            Labone, Accra
          </p>
        </div>
      </div>

      {/* Headline */}
      <div className="hero-rise relative hidden flex-1 flex-col justify-end px-gutter lg:flex pb-[clamp(40px,16svh,180px)] pt-[calc(var(--header-h)+88px)]">
        <p className="eyebrow text-[9px] tracking-[0.3em] text-ivory">
          Forme / A private wellness club
        </p>
        <h1 className="-ml-1.5 mt-7 font-serif text-[clamp(64px,8.68vw,150px)] leading-[0.88] tracking-[-0.02em] text-ivory">
          Inside,
          <br />
          <em>it’s quiet.</em>
        </h1>
      </div>

      {/* Lower band, ruled off by the two hairlines */}
      <div className="hero-rise relative hidden lg:grid lg:h-[min(317px,28.4svh)] lg:min-h-[250px] lg:grid-cols-[minmax(0,600fr)_minmax(0,1128fr)]">
        <div className="absolute left-0 top-0 h-px w-full bg-ivory/35 lg:w-[70.6%]" />
        <div className="absolute bottom-0 left-[34.72%] top-0 hidden w-px bg-ivory/35 lg:block" />

        <div className="flex flex-col justify-between gap-10 py-6 pl-gutter pr-6">
          <p className="text-[12px] uppercase leading-[1.6] tracking-[0.04em] text-ivory">
            For anyone ready to invest in themselves:
            <br />
            wherever you are in your wellness journey,
            <br />
            we meet you there.
          </p>
          <div>
            <p className="font-serif text-[clamp(48px,4.17vw,72px)] leading-none tracking-[-0.02em] text-ivory">
              Est. 2027
            </p>
            <p className="eyebrow mt-3.5 pb-5 text-[9px] tracking-[0.3em] text-ivory">
              Labone, Accra
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-10 px-gutter py-6 lg:pl-10">
          <a href="#practice" className="flex w-[172px] flex-col gap-3.5">
            <span className="flex items-center justify-between">
              <span className="text-[14px] font-light text-ivory">
                Discover the club
              </span>
              <Image src="/icons/arrow-down.svg" alt="" width={14} height={14} />
            </span>
            <span className="h-px w-full bg-ivory/70" />
          </a>
          <p className="eyebrow pb-5 text-[9px] tracking-[0.3em] text-ivory">
            Your time, held privately.
          </p>
        </div>
      </div>

      {/* Membership card: desktop only, floating over the render. Anchored at the
          design's top offset, and lifted on short screens so it never runs off the hero. */}
      <MembershipCard
        id="membership-title"
        className="hero-rise absolute right-gutter top-[min(max(27.6%,calc(var(--header-h)_+_52px)),calc(100%_-_660px))] w-[396px] max-lg:hidden"
      />
    </section>

    {/* Mobile and tablet: the membership card follows the hero as its own block */}
    <div className="px-gutter pb-6 pt-10 md:pb-12 md:pt-16 lg:hidden">
      <MembershipCard id="membership-title-compact" className="border border-line" />
    </div>
    </>
  );
}
