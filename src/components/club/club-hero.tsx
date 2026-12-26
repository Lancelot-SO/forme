import { getImageProps } from "next/image";

const alt = "Inside the club at Forme, in wine plaster and low light";

/** Art-directed backdrop: the lounge on mobile and tablet, the reformer room on desktop. */
function HeroBackdrop() {
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: "/images/reformer-room.jpg",
    alt,
    width: 1112,
    height: 1400,
    sizes: "173vw",
  });
  const {
    props: { srcSet: tabletSrcSet, ...rest },
  } = getImageProps({
    src: "/images/lounge.jpg",
    alt,
    width: 636,
    height: 645,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    // On desktop the box is oversized and offset to crop to the right-hand side of the room
    <picture className="pointer-events-none absolute inset-0 lg:inset-auto lg:left-[-72.41%] lg:top-[-71.43%] lg:h-[238.1%] lg:w-[172.41%]">
      <source media="(min-width: 64rem)" srcSet={desktopSrcSet} sizes="173vw" />
      <source srcSet={tabletSrcSet} sizes="100vw" />
      <img {...rest} alt={alt} className="absolute inset-0 size-full object-cover" />
    </picture>
  );
}

export function ClubHero() {
  return (
    <section className="relative flex min-h-[clamp(540px,162.85vw,640px)] flex-col overflow-clip bg-umber md:min-h-[clamp(720px,98.32vw,820px)] lg:min-h-0">
      <HeroBackdrop />
      <div className="absolute inset-0 bg-umber/50" />

      <div className="relative flex flex-1 flex-col justify-end px-gutter pt-[calc(var(--header-h)+48px)] lg:block lg:flex-none lg:pb-[clamp(48px,5.15vw,89px)] lg:pt-[calc(var(--header-h)+clamp(56px,6.25vw,108px))]">
        <p className="eyebrow text-[11px] tracking-[0.26em] text-sand lg:text-[10px] lg:tracking-[0.3em]">
          The club
        </p>
        <h1 className="-ml-0.5 mt-3.5 font-serif text-[clamp(34px,11.7vw,56px)] leading-none tracking-[-0.02em] text-ivory md:text-[clamp(64px,9.59vw,80px)] lg:-ml-1.5 lg:mt-[23px] lg:text-[clamp(40px,6.48vw,112px)] lg:leading-[0.96]">
          For those who already <br />
          understand their bodies.
        </h1>
      </div>

      {/* Lower band: ruled off by two hairlines on desktop, plain below */}
      <div className="relative lg:min-h-[clamp(112px,11.57vw,200px)] lg:border-t lg:border-ivory/30">
        <div className="absolute bottom-0 left-[34.72%] top-0 hidden w-px bg-ivory/30 lg:block" />
        <p className="pb-8 pl-gutter pr-gutter md:max-w-[calc(484px+var(--gutter))] md:pr-6 pt-6 text-[13px] font-light md:pb-[clamp(56px,8.63vw,72px)] md:text-[15px] leading-[1.6] text-ivory lg:max-w-[34.72%] lg:py-7 lg:text-[12px] lg:font-normal lg:uppercase lg:tracking-[0.04em]">
          A private wellness club in Labone, Accra. By invitation.
        </p>
      </div>
    </section>
  );
}
