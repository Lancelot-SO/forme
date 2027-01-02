"use client";

import Image from "next/image";
import { useRef } from "react";
import { useAutoSlide } from "@/lib/use-auto-slide";
import { Cta } from "@/components/cta";

type Crop = { width: string; height: string; left: string; top: string };

type Room = {
  name: string;
  caption: string;
  /** Shorter caption used on the mobile and tablet designs, where it differs. */
  captionCompact?: string;
  src: string;
  alt: string;
  /** Crop as percentages of the 340 × 852 mobile panel. */
  mobile: Crop;
  /** Crop as percentages of the 700 × 1194 tablet panel. */
  tablet: Crop;
  /** Crop as percentages of the 1440 × 1117 desktop panel. */
  desktop: Crop;
};

const rooms: Room[] = [
  {
    name: "Reception",
    caption: "Greeted by name. Shoes off, phone away, the city left at the door.",
    src: "/images/lounge.jpg",
    alt: "Reception: a pale sculpture against fluted wine plaster",
    mobile: { width: "321.22%", height: "130%", left: "-137.16%", top: "-1.5%" },
    tablet: { width: "218.65%", height: "130%", left: "-73.56%", top: "-1.5%" },
    desktop: { width: "170%", height: "222.26%", left: "-38.5%", top: "-2.45%" },
  },
  {
    name: "Lounge",
    caption: "A curved sofa and low light, for the quarter hour before class.",
    src: "/images/lounge.jpg",
    alt: "The lounge: a curved sofa in low light",
    mobile: { width: "321.22%", height: "130%", left: "-44.24%", top: "-24%" },
    tablet: { width: "218.65%", height: "130%", left: "-23.73%", top: "-24%" },
    desktop: { width: "150%", height: "196.11%", left: "-10%", top: "-72.08%" },
  },
  {
    name: "The hall",
    caption: "Reformers in a long hall of wine plaster, under the rose cove light.",
    captionCompact: "Reformers in wine plaster, under the rose cove light.",
    src: "/images/hall.jpg",
    alt: "The hall: reformers in wine plaster under rose cove light",
    mobile: { width: "210.32%", height: "100%", left: "-55.16%", top: "0%" },
    tablet: { width: "143.16%", height: "100%", left: "-21.58%", top: "0%" },
    desktop: { width: "100%", height: "153.6%", left: "0%", top: "-26.8%" },
  },
  {
    name: "Reformer",
    caption: "Oak frames and wine leather, for private sessions.",
    src: "/images/reformer-room.jpg",
    alt: "The reformer room: oak frames and wine leather",
    mobile: { width: "278.65%", height: "140%", left: "-178.65%", top: "-14%" },
    tablet: { width: "189.68%", height: "140%", left: "-89.68%", top: "-14%" },
    desktop: { width: "150%", height: "243.46%", left: "-50%", top: "-50.21%" },
  },
  {
    name: "The Suite",
    caption: "Lamplight and framed art, held for one guest at a time.",
    src: "/images/suite.jpg",
    alt: "The Suite: lamplight and framed art",
    mobile: { width: "429.96%", height: "100%", left: "-164.98%", top: "0%" },
    tablet: { width: "292.67%", height: "100%", left: "-96.33%", top: "0%" },
    desktop: { width: "133.1%", height: "100%", left: "-16.55%", top: "0%" },
  },
  {
    name: "Matcha",
    caption: "Marble, bouclé and a slow pour after class.",
    src: "/images/matcha.jpg",
    alt: "The matcha bar: marble counter and bouclé chairs",
    mobile: { width: "517.34%", height: "100%", left: "-208.67%", top: "0%" },
    tablet: { width: "352.15%", height: "100%", left: "-126.07%", top: "0%" },
    desktop: { width: "160.14%", height: "100%", left: "-30.07%", top: "0%" },
  },
];

const cropVars = (r: Room) =>
  ({
    "--mw": r.mobile.width,
    "--mh": r.mobile.height,
    "--ml": r.mobile.left,
    "--mt": r.mobile.top,
    "--tw": r.tablet.width,
    "--th": r.tablet.height,
    "--tl": r.tablet.left,
    "--tt": r.tablet.top,
    "--dw": r.desktop.width,
    "--dh": r.desktop.height,
    "--dl": r.desktop.left,
    "--dt": r.desktop.top,
  }) as React.CSSProperties;

/*
 * Lengths inside the track are height-relative: `--u` is one design pixel,
 * measured against the 852px mobile frame, the 1194px tablet frame from `md`
 * and the 1117px desktop frame from `lg`. `--inset` is every panel's left padding.
 */
const scale =
  "[--house-h:clamp(560px,100svh,852px)] [--u:calc(var(--house-h)/852)] [--inset:var(--gutter)] md:[--house-h:clamp(560px,100svh,1194px)] md:[--u:calc(var(--house-h)/1194)] lg:[--house-h:clamp(560px,100svh,1117px)] lg:[--u:calc(var(--house-h)/1117)] lg:[--inset:max(calc(var(--u)*88),24px)]";

export function HouseWalk() {
  const track = useRef<HTMLDivElement>(null);
  // The walk moves on to the next room by itself; it waits while the visitor steers.
  useAutoSlide(track, { interval: 4500 });
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  // Drag sideways with a mouse; touch and trackpads use native scrolling.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = {
      active: true,
      startX: e.clientX,
      startScroll: track.current.scrollLeft,
      moved: false,
    };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active || !track.current) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 5) d.moved = true;
    track.current.scrollLeft = d.startScroll - dx;
  };
  const endDrag = () => {
    drag.current.active = false;
  };
  // A drag should not count as a click on the control underneath.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const goTo = (index: number) => {
    const el = track.current;
    const target = el?.querySelector<HTMLElement>(`[data-room="${index}"]`);
    if (!el || !target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section aria-labelledby="spaces-title" className={scale}>
      <div
        ref={track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className="no-scrollbar relative flex h-(--house-h) cursor-grab select-none gap-2 overflow-x-auto overflow-y-clip bg-ivory active:cursor-grabbing lg:gap-3"
      >
        {/* Intro */}
        <div className="relative flex w-[min(calc(var(--u)*330),86vw)] shrink-0 flex-col overflow-clip bg-wine pl-(--inset) pr-6 pt-[max(calc(var(--u)*272),calc(var(--header-h)_+_24px))] md:w-[min(calc(var(--u)*600),86vw)] md:pt-[max(calc(var(--u)*392),calc(var(--header-h)_+_24px))] lg:w-[min(calc(var(--u)*720),86vw)] lg:pt-[max(calc(var(--u)*260),calc(var(--header-h)_+_24px))]">
          <Image
            src="/images/spaces-plaster.jpg"
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 45vw, 86vw"
            className="pointer-events-none object-cover"
          />
          <p className="relative text-[12px] text-cream lg:text-[13px]">The spaces</p>
          <h1
            id="spaces-title"
            className="relative mt-[calc(var(--u)*13)] font-serif text-[length:min(calc(var(--u)*60),16vw)] leading-[0.96] tracking-[-0.03em] text-ivory md:text-[length:min(calc(var(--u)*112),15vw)] lg:-ml-1.5 lg:mt-[calc(var(--u)*24)] lg:text-[length:min(calc(var(--u)*120),15vw)]"
          >
            Walk the
            <br />
            house.
          </h1>
          <p className="relative mt-[calc(var(--u)*25)] max-w-[504px] text-[14px] font-light leading-[1.6] text-cream md:text-[16px] lg:mt-[calc(var(--u)*50)] lg:max-w-[420px] lg:leading-[1.65]">
            Three rooms to train in, and the spaces around them, in the order
            you’d walk them.{" "}
            <span className="lg:hidden">Swipe to walk through.</span>
            <span className="hidden lg:inline">Drag or scroll sideways.</span>
          </p>
          <Image
            src="/icons/spaces-arrow-long-tablet.svg"
            alt=""
            width={96}
            height={24}
            className="absolute bottom-[5.63%] left-(--inset) md:bottom-[6.03%] lg:hidden"
          />
          <Image
            src="/icons/spaces-arrow-long.svg"
            alt=""
            width={120}
            height={24}
            className="absolute bottom-[7.9%] left-(--inset) hidden lg:block"
          />
        </div>

        {rooms.map((room, i) => {
          const next = rooms[i + 1];
          return (
            <article
              key={room.name}
              data-room={i}
              aria-label={room.name}
              className="relative w-[min(calc(var(--u)*340),92vw)] shrink-0 overflow-clip bg-umber md:w-[min(calc(var(--u)*700),92vw)] lg:w-[min(calc(var(--u)*1440),92vw)]"
            >
              {/* Fixed-ratio frame so the design crop holds when the panel narrows */}
              <div className="absolute left-1/2 top-0 aspect-[340/852] h-full -translate-x-1/2 md:aspect-[700/1194] lg:aspect-[1440/1117]">
                {/* eslint-disable-next-line @next/next/no-img-element -- cropped to the design framing */}
                <img
                  src={room.src}
                  alt={room.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="pointer-events-none absolute left-(--ml) top-(--mt) h-(--mh) w-(--mw) max-w-none md:left-(--tl) md:top-(--tt) md:h-(--th) md:w-(--tw) lg:left-(--dl) lg:top-(--dt) lg:h-(--dh) lg:w-(--dw)"
                  style={cropVars(room)}
                />
              </div>
              <div className="absolute inset-0 bg-umber/30" />

              <div className="absolute inset-x-0 top-[max(calc(var(--u)*100),calc(var(--header-h)_+_24px))] flex items-start justify-between gap-6 pl-(--inset) pr-6 md:top-[max(calc(var(--u)*130),calc(var(--header-h)_+_24px))] lg:top-[max(calc(var(--u)*170),calc(var(--header-h)_+_24px))] lg:pr-[max(calc(var(--u)*205),24px)]">
                <div className="max-w-[260px] md:max-w-[min(360px,85%)] lg:max-w-[min(380px,70%)]">
                  <p className="font-serif text-[18px] italic leading-[normal] text-ivory md:text-[22px] lg:text-[24px]">
                    {String(i + 1).padStart(2, "0")} / {String(rooms.length).padStart(2, "0")}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-[1.55] text-ivory md:mt-1.5 md:text-[16px] lg:mt-3 lg:text-[18px]">
                    {room.captionCompact ? (
                      <>
                        <span className="lg:hidden">{room.captionCompact}</span>
                        <span className="hidden lg:inline">{room.caption}</span>
                      </>
                    ) : (
                      room.caption
                    )}
                  </p>
                </div>
                {next && (
                  <button
                    type="button"
                    onClick={() => goTo(i + 1)}
                    className="mt-2.5 hidden shrink-0 cursor-pointer whitespace-nowrap text-[14px] text-cream hover:underline hover:underline-offset-4 lg:block"
                  >
                    Next · {next.name}
                  </button>
                )}
              </div>

              <h2 className="absolute bottom-[calc(var(--u)*13)] left-[calc(var(--u)*18)] whitespace-nowrap font-serif text-[length:min(calc(var(--u)*72),19vw)] leading-none tracking-[-0.04em] text-ivory md:bottom-[calc(var(--u)*31)] md:left-[max(calc(var(--u)*42),18px)] md:text-[length:min(calc(var(--u)*146),19vw)] lg:bottom-[calc(var(--u)*52)] lg:left-[max(calc(var(--u)*70),18px)] lg:text-[length:min(calc(var(--u)*207),14.5vw)] lg:tracking-[-0.05em]">
                {room.name}
              </h2>
            </article>
          );
        })}

        {/* Outro */}
        <div className="flex w-[min(calc(var(--u)*330),100vw)] shrink-0 flex-col bg-wine pl-(--inset) pr-6 pt-[max(calc(var(--u)*300),calc(var(--header-h)_+_24px))] md:w-[min(calc(var(--u)*600),100vw)] md:pt-[max(calc(var(--u)*420),calc(var(--header-h)_+_24px))] lg:w-[min(calc(var(--u)*880),100vw)] lg:justify-center lg:pt-0">
          <h2 className="font-serif text-[length:min(calc(var(--u)*52),14vw)] leading-[0.96] tracking-[-0.02em] text-ivory md:text-[length:min(calc(var(--u)*96),14vw)] lg:text-[length:min(calc(var(--u)*110),14vw)] lg:tracking-[-0.03em]">
            See it
            <br />
            in person.
          </h2>
          <p className="mt-[calc(var(--u)*20)] max-w-[504px] text-[14px] font-light leading-[1.6] text-cream md:text-[16px] lg:mt-[calc(var(--u)*58)] lg:max-w-[440px] lg:leading-[1.65]">
            Membership begins with an application. Once it’s accepted, your
            concierge invites you for a private tour.
          </p>
          <Cta variant="ivory" className="mt-6 self-start lg:mt-10" />
        </div>
      </div>
    </section>
  );
}
