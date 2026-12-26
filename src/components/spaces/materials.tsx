import Image from "next/image";

type Crop = { width: string; height: string; left: string; top: string };

type Material = {
  name: string;
  body: string;
  src: string;
  alt: string;
  /** Optional crops, as percentages of the tile (mobile/tablet 172 × 206, desktop 357 × 440). */
  crop?: { compact: Crop; desktop: Crop };
};

const materials: Material[] = [
  {
    name: "Wine plaster",
    body: "Hand-trowelled limewash on every wall.",
    src: "/images/spaces-plaster.jpg",
    alt: "Wine limewash plaster, close up",
  },
  {
    name: "Oak",
    body: "Reformer frames, floors and the reception desk.",
    src: "/images/detail-4.jpg",
    alt: "Oak floorboards beneath a reformer frame",
  },
  {
    name: "Bouclé",
    body: "The lounge sofa and the matcha bar chairs.",
    src: "/images/spaces-boucle.jpg",
    alt: "Cream bouclé upholstery, close up",
  },
  {
    name: "Marble",
    body: "The matcha bar counter, veined in wine.",
    src: "/images/matcha.jpg",
    alt: "Marble counter of the matcha bar, veined in wine",
    crop: {
      compact: { width: "543.98%", height: "220%", left: "-221.99%", top: "0%" },
      desktop: { width: "559.79%", height: "220%", left: "-229.9%", top: "0%" },
    },
  },
];

const cropVars = (c: { compact: Crop; desktop: Crop }) =>
  ({
    "--tw": c.compact.width,
    "--th": c.compact.height,
    "--tl": c.compact.left,
    "--tt": c.compact.top,
    "--dw": c.desktop.width,
    "--dh": c.desktop.height,
    "--dl": c.desktop.left,
    "--dt": c.desktop.top,
  }) as React.CSSProperties;

export function Materials() {
  return (
    <section
      aria-labelledby="materials-title"
      className="flex flex-col gap-7 px-gutter-wide pb-20 pt-[72px] md:gap-10 md:pb-[clamp(80px,14.39vw,120px)] md:pt-[clamp(72px,13.43vw,112px)] lg:gap-16 lg:pb-[clamp(96px,10.42vw,180px)] lg:pt-[clamp(88px,9.26vw,160px)]"
    >
      <div className="flex flex-col justify-between gap-7 md:gap-10 lg:flex-row lg:items-end lg:gap-6">
        <h2
          id="materials-title"
          className="font-serif text-[clamp(30px,9.16vw,36px)] leading-[normal] tracking-[-0.015em] text-wine md:text-[clamp(38px,6.71vw,56px)] lg:text-[clamp(40px,4.17vw,72px)] lg:tracking-[-0.02em]"
        >
          What you’ll touch.
        </h2>
        <p className="max-w-[420px] text-[14px] font-light leading-[1.65] text-taupe md:text-[16px] lg:w-[360px] lg:max-w-[360px]">
          Four materials carry every room, from the door to the Suite.
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-4 md:gap-x-4 lg:gap-x-5">
        {materials.map((m) => (
          <li key={m.name} className="flex flex-col gap-2.5 lg:gap-3.5">
            <div className="relative aspect-[172/206] w-full overflow-clip bg-linen lg:aspect-[357/440]">
              {m.crop ? (
                // eslint-disable-next-line @next/next/no-img-element -- cropped to the design framing
                <img
                  src={m.src}
                  alt={m.alt}
                  loading="lazy"
                  className="absolute left-(--tl) top-(--tt) h-(--th) w-(--tw) max-w-none lg:left-(--dl) lg:top-(--dt) lg:h-(--dh) lg:w-(--dw)"
                  style={cropVars(m.crop)}
                />
              ) : (
                <Image
                  src={m.src}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 768px) 22vw, 45vw"
                  className="object-cover"
                />
              )}
            </div>
            <h3 className="font-serif text-[22px] leading-[normal] text-wine md:text-[24px] lg:text-[30px]">
              {m.name}
            </h3>
            <p className="max-w-[330px] text-[13px] font-light leading-[1.55] text-taupe lg:text-[14px] lg:leading-[1.6]">
              {m.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
