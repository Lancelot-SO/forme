"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Cta } from "@/components/cta";
import { routes } from "@/lib/site";
import { useAutoSlide } from "@/lib/use-auto-slide";

type Room = {
  name: string;
  caption: string;
  src: string;
  /** Panel width in the 1117px-tall design; scales with the section height. */
  width: number;
  /** Optional crop, as percentages of the panel (matches the design framing). */
  crop?: { width: string; height: string; left: string; top: string };
  /** The same, for the 560x700 tablet card. */
  tabletCrop?: { width: string; height: string; left: string; top: string };
  /** The same, for the 300x460 mobile card. */
  mobileCrop?: { width: string; height: string; left: string; top: string };
};

const rooms: Room[] = [
  {
    name: "The hall",
    caption: "Reformers in wine plaster, under the rose cove light.",
    src: "/images/hall.jpg",
    width: 1180,
  },
  {
    name: "Reformer",
    caption: "Oak frames and wine leather, for private hours.",
    src: "/images/reformer-room.jpg",
    width: 1000,
    crop: { width: "151.52%", height: "170.78%", left: "-51.52%", top: "-51.23%" },
    tabletCrop: { width: "166.67%", height: "133.33%", left: "-66.67%", top: "-20%" },
    mobileCrop: { width: "200%", height: "133.33%", left: "-100%", top: "-20%" },
  },
  {
    name: "The Suite",
    caption: "Lamplight and framed art, held for one guest.",
    src: "/images/suite.jpg",
    width: 1000,
  },
  {
    name: "Matcha",
    caption: "Marble, bouclé, a slow pour after class.",
    src: "/images/matcha.jpg",
    width: 920,
  },
  {
    name: "Lounge",
    caption: "A curved sofa, and a door onto the hall.",
    src: "/images/lounge.jpg",
    width: 1000,
  },
];

/** Converts a design-pixel length (at 1117px section height) into a height-relative length. */
const u = (px: number) => `calc(var(--house-h) * ${px / 1117})`;

export function WalkTheHouse() {
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<HTMLDivElement>(null);
  // Both rows move on by themselves; only the one shown at this width scrolls.
  useAutoSlide(track);
  useAutoSlide(cards);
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
  // A drag should not count as a click on the room link underneath.
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  return (
    <section
      aria-label="Walk the house"
      className="[--house-h:clamp(560px,100svh,1117px)]"
    >
      {/* Mobile and tablet: heading above a row of cards to swipe through */}
      <div className="py-10 md:pb-[100px] md:pt-14 lg:hidden">
        <h2 className="px-gutter font-serif text-[clamp(32px,10.18vw,40px)] leading-[normal] tracking-[-0.01em] text-wine md:text-[clamp(40px,6.71vw,56px)] md:tracking-[-0.015em]">
          One quiet house.
        </h2>
        <p className="mt-2 px-gutter text-[14px] font-light text-taupe md:mt-2.5 md:text-[16px]">
          A first look. Tap a room to walk the whole house.
        </p>
        <div
          ref={cards}
          className="no-scrollbar mt-10 flex snap-x gap-3 overflow-x-auto md:gap-4 overflow-y-clip px-gutter [scroll-padding-inline:var(--gutter)]"
        >
          {rooms.map((room) => (
            <Link
              key={room.name}
              href={routes.spaces}
              className="relative aspect-[300/460] w-[min(300px,80vw)] shrink-0 snap-start md:aspect-[560/700] md:w-[min(560px,80vw)] overflow-clip bg-umber [container-type:inline-size]"
            >
              {room.tabletCrop && room.mobileCrop ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element -- cropped to the design framing */}
                  <img
                    src={room.src}
                    alt=""
                    loading="lazy"
                    className="pointer-events-none absolute max-w-none md:hidden"
                    style={room.mobileCrop}
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element -- cropped to the design framing */}
                  <img
                    src={room.src}
                    alt=""
                    loading="lazy"
                    className="pointer-events-none absolute max-w-none max-md:hidden"
                    style={room.tabletCrop}
                  />
                </>
              ) : (
                <Image
                  src={room.src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 560px, 300px"
                  className="pointer-events-none object-cover"
                />
              )}
              <div className="absolute inset-0 bg-umber/22" />
              <p className="absolute bottom-[4cqw] left-[5.33cqw] font-serif text-[21.33cqw] leading-none tracking-[-0.03em] text-ivory whitespace-nowrap md:bottom-[3.2cqw] md:left-[4.3cqw] md:text-[21.43cqw]">
                {room.name}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Desktop: full-height track to drag sideways */}
      <div
        ref={track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className="no-scrollbar hidden h-(--house-h) cursor-grab select-none gap-3 overflow-x-auto overflow-y-clip bg-ivory active:cursor-grabbing lg:flex"
      >
        <Link
          href={routes.spaces}
          className="relative -mr-3 flex shrink-0 flex-col justify-center px-gutter"
          style={{ width: `min(${u(640)}, 86vw)` }}
        >
          <h2 className="font-serif text-[clamp(52px,7.5svh,84px)] leading-none tracking-[-0.02em] text-wine">
            One quiet
            <br />
            house.
          </h2>
          <p className="mt-8 max-w-[380px] text-[16px] font-light text-taupe">
            A first look. Tap any room to walk the whole house.
          </p>
          <Image
            src="/icons/arrow-long.svg"
            alt=""
            width={96}
            height={24}
            className="absolute bottom-[7.9%] left-gutter"
          />
        </Link>

        {rooms.map((room, i) => (
          <Link
            key={room.name}
            href={routes.spaces}
            className="relative shrink-0 overflow-clip bg-umber"
            style={{ width: `min(${u(room.width)}, 92vw)` }}
          >
            {room.crop ? (
              // eslint-disable-next-line @next/next/no-img-element -- cropped to the design framing
              <img
                src={room.src}
                alt=""
                loading="lazy"
                className="pointer-events-none absolute max-w-none"
                style={room.crop}
              />
            ) : (
              <Image
                src={room.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 60vw, 92vw"
                className="pointer-events-none object-cover"
              />
            )}
            <div className="absolute inset-0 bg-umber/22" />
            <p className="absolute left-14 top-[12.5%] font-serif text-[28px] italic leading-[normal] text-ivory">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="absolute left-14 top-[calc(12.5%+44px)] w-[300px] max-w-[70%] text-[15px] leading-[1.5] text-ivory">
              {room.caption}
            </p>
            <p
              className="absolute left-14 font-serif leading-none tracking-[-0.04em] text-ivory whitespace-nowrap"
              style={{ fontSize: `min(${u(220)}, 20vw)`, bottom: u(42) }}
            >
              {room.name}
            </p>
          </Link>
        ))}

        <div
          className="flex shrink-0 flex-col justify-center bg-wine px-gutter"
          style={{ width: `min(${u(760)}, 100vw)` }}
        >
          <h3 className="max-w-[560px] font-serif text-[clamp(48px,6.45svh,72px)] leading-[1.04] tracking-[-0.015em] text-ivory">
            See it in person.
          </h3>
          <p className="mt-7 max-w-[440px] text-[16px] font-light leading-[1.6] text-cream">
            Membership begins with an application. Once it’s accepted, your
            concierge invites you for a private tour.
          </p>
          <Cta variant="ivory" className="mt-10 self-start" />
          <Link
            href={routes.spaces}
            className="mt-7 self-start text-[15px] text-cream underline underline-offset-4"
          >
            Or walk the house&nbsp;&nbsp;→
          </Link>
        </div>
      </div>
    </section>
  );
}
