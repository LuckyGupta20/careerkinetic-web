import Image from "next/image";
import DecorReveal from "./DecorReveal";

type Decor = {
  src: string;
  width: number;
  height: number;
  /** which page edge it is anchored to */
  side: "left" | "right";
  /** distance from that edge in px (negative = pushed off-screen, gets cropped) */
  offset: number;
  /** vertical position relative to the row */
  top: number;
  /** rotation exactly as Figma shows it (Figma counter-clockwise = positive) */
  figmaRotation?: number;
  flipX?: boolean;
  crop?: boolean;
  objectPosition?: string;
   m?: { width: number; height: number; offset: number; top: number };
};

type Icon = {
  src: string;
  width: number;
  height: number;
  left: number;
  top: number;
  /** CSS degrees (positive = clockwise) */
  rotate: number;
};

type LifestyleItem = {
  title: string;
  text: string;
  gradient: string;
  icon: Icon;
decor: Decor | Decor[];
mobileDecor?: Decor | Decor[];
};

const ITEMS: LifestyleItem[] = [
  {
    title: "Mornings",
    text: "Your sleep + caffeine history inform timing suggestion. Not prescriptive, just contextual.",
    gradient: "from-pastel-mint to-pastel-lemon",
    icon: {
      src: "/images/beyond-lifestyle/coffee.png",
      width: 90,
      height: 90,
      left: 106,
      top: 0,
      rotate: 0,
    },
    decor: {
      src: "/images/beyond-lifestyle/pillow.png",
      width: 390,
      height: 260,
      side: "left",
      offset: -120,
      top: -50,
      figmaRotation: -16.91,
        m: { width: 160, height: 107, offset: -85, top: 105 },
    },
    mobileDecor: {
  src: "/images/beyond-lifestyle/pillow.png",
  width: 165, height: 111, side: "left", offset: -85, top: 105,
  figmaRotation: -16.91,
},
  },
  {
    title: "Training",
    text: "Power vs endurance leaning considered alongside recent activity, not used to diagnose ability.",
    gradient: "from-pastel-blush to-pastel-sky",
    icon: {
      src: "/images/beyond-lifestyle/dumbbell.png",
      width: 90,
      height: 90,
      left: 98,
      top: 2,
      rotate: -10,
    },
    decor: [
  // upper shoe (left shoe of the pair)
  {
    src: "/images/beyond-lifestyle/shoes.png",
    width: 200,
    height: 230,
    side: "right",
    offset: -70,
    top: -30,
    figmaRotation: -27.07,
    crop: true,
    objectPosition: "left center",
  },
  // lower shoe (right shoe of the pair), moved up and tilted toward the upper one
  {
    src: "/images/beyond-lifestyle/shoes.png",
    width: 130,
    height: 230,
    side: "right",
    offset: -25,
    top: 10,
    figmaRotation: -50,
    crop: true,
    objectPosition: "right center",
     m: { width: 65, height: 115, offset: -15, top: 62 },
  },
],
mobileDecor: [
  // upper shoe
  {
    src: "/images/beyond-lifestyle/shoes.png",
    width: 100, height: 115, side: "right", offset: -35, top: 10,
    figmaRotation: -27.07,
    crop: true,
    objectPosition: "left center",
  },
  // lower shoe, tucked close under the upper one
  {
    src: "/images/beyond-lifestyle/shoes.png",
    width: 65, height: 115, side: "right", offset: -20, top: 48,
    figmaRotation: -50,
    crop: true,
    objectPosition: "right center",
  },
],
  },
  {
    title: "Hair Care",
    text: "Family history + observed pattern + genetic associations presented with transparent uncertainty.",
    gradient: "from-pastel-fog to-pastel-fog-deep",
    icon: {
      src: "/images/beyond-lifestyle/oil.png",
      width: 142,
      height: 95,
      left: 66,
      top: -22,
      rotate: -9,
    },
    decor: {
      src: "/images/beyond-lifestyle/hairbrush.png",
      width: 340,
      height: 226,
      side: "left",
      offset: -110,
      top: 30,
      flipX: true,
       m: { width: 150, height: 100, offset: -85, top: 150 },
    },
    mobileDecor: {
  src: "/images/beyond-lifestyle/hairbrush.png",
  width: 165, height: 110, side: "left", offset: -85, top: 135,
  flipX: true,
},
  },
];

function DecorImage({ d, mobile = false }: { d: Decor; mobile?: boolean }) {
  const g = mobile && d.m ? { ...d, ...d.m } : d;

  const rotate = g.figmaRotation ? `rotate(${-g.figmaRotation}deg)` : "";
  const flip = g.flipX ? "scaleX(-1)" : "";

  return (
    <div
      style={{
        position: "absolute",
        [g.side]: g.offset,
        top: g.top,
        width: g.width,
        height: g.height,
        transform: `${rotate} ${flip}`.trim() || undefined,
        overflow: g.crop ? "hidden" : "visible",
      }}
    >
      {g.crop ? (
        <Image
          src={g.src}
          alt=""
          fill
          sizes={`${g.width}px`}
          className="object-cover"
          style={{ objectPosition: g.objectPosition }}
        />
      ) : (
        <Image
          src={g.src}
          alt=""
          width={g.width}
          height={g.height}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
}

export default function BeyondLifestyle() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="relative mx-auto flex max-w-[800px] flex-col items-center px-5">
        <h2 className="max-w-[350px] text-center font-display text-[32px] font-bold leading-[38px] tracking-normal 	text-ink md:max-w-none md:text-[36px] md:leading-none md:tracking-[-0.02em] md:text-ink-deep">
          Make it “Beyond <span className="text-purple">Lifestyle”</span>
        </h2>

        <p className="mt-6 w-full max-w-[350px] text-center 	font-plex text-[17px] leading-[26px] 	text-ink md:mt-10 md:max-w-[403px] md:text-left md:text-[20px] md:leading-[25px] md:text-ink-deep">
          Meet <strong className="font-bold italic">QodAI</strong>, an Ai which is
          intended to help you turn relevant information into practical everyday
          lifestyle guidance — not as a floating chatbot, but as a connected
          intelligence layer that learns from context you choose to share, like
          your:
        </p>

        {/* ---------- MOBILE: Figma cards (246 x 255) ---------- */}
<div className="mt-8 flex w-full flex-col items-center gap-5 md:hidden">
  {ITEMS.map((item) => (
    <div key={item.title} className="relative h-[255px] w-[246px]">
      <div
        className={`flex h-full w-full flex-col gap-3 rounded-[28px] bg-gradient-to-br p-5 ${item.gradient}`}
      >
        <h3 className="font-display text-[22px] font-bold leading-none tracking-normal 	text-ink">
  {item.title}
</h3>

        <p className="font-plex text-[15px] leading-[22px] 	text-ink">
  {item.text}
</p>

        <Image
  src={item.icon.src}
  alt=""
  aria-hidden
  width={item.icon.width}
  height={item.icon.height}
  className="mt-auto h-[80px] w-auto self-center object-contain"
  style={{ transform: "none" }}
/>
      </div>

      {/* Decor: anchored to the card, on top, clipped by the section edge */}
      <div
  aria-hidden
  className="pointer-events-none absolute left-1/2 top-0 z-10 h-full w-screen -translate-x-1/2"
>
{(() => {
  const list = item.mobileDecor ?? item.decor;
  const arr = Array.isArray(list) ? list : [list];
  return (
    <DecorReveal side={arr[0].side}>
      {arr.map((d, i) => (
        <DecorImage key={i} d={d} />
      ))}
    </DecorReveal>
  );
})()}
</div>
    </div>
  ))}
</div>

        {/* ---------- DESKTOP: your existing pill layout ---------- */}
        <div className="mt-20 hidden w-full max-w-[403px] flex-col gap-24 md:flex md:gap-32">
          {ITEMS.map((item) => (
            <div key={item.title} className="relative h-[192px] w-full">
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-screen -translate-x-1/2 xl:block"
              >
                {(Array.isArray(item.decor) ? item.decor : [item.decor]).map(
                  (d, i) => (
                    <DecorImage key={i} d={d} />
                  )
                )}
              </div>

              <div
                className={`absolute left-[50px] top-0 h-[192px] w-[109px] rounded-[54.5px] bg-gradient-to-b ${item.gradient}`}
              />

              <Image
                src={item.icon.src}
                alt=""
                aria-hidden
                width={item.icon.width}
                height={item.icon.height}
                className="absolute object-contain"
                style={{
                  left: item.icon.left,
                  top: item.icon.top,
                  width: item.icon.width,
                  height: item.icon.height,
                  transform: `rotate(${item.icon.rotate}deg)`,
                }}
              />

              <h3 className="absolute left-0 top-[36px] font-display text-[18px] font-bold text-ink-deep">
                {item.title}
              </h3>

              <p className="absolute left-[90px] top-[100px] w-[calc(100%-90px)] 	font-plex text-[16px] leading-[20px] text-ink-deep">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}