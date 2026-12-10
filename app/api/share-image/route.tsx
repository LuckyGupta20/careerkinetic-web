import { ImageResponse } from "next/og";
import { getShareData } from "@/lib/quizShare";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const W = 1080;
const H = 1080;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const data = getShareData(
    searchParams.get("a") ?? undefined,
    searchParams.get("q") ?? undefined
  );

  const dir = path.join(process.cwd(), "app", "api", "share-image");
  const [extraBold, bold, semiBold, logoBuf, badgeBuf, tenBuf] = await Promise.all([
    readFile(path.join(dir, "Montserrat-ExtraBold.ttf")),
    readFile(path.join(dir, "Montserrat-Bold.ttf")),
    readFile(path.join(dir, "Montserrat-SemiBold.ttf")),
    readFile(path.join(dir, "logo.png")),
    readFile(path.join(dir, "badge.png")).catch(() => null), // optional
    readFile(path.join(dir, "ten.png")).catch(() => null),
  ]);

  const logoH = 90;
  const logoW = Math.round(
    (logoBuf.readUInt32BE(16) / logoBuf.readUInt32BE(20)) * logoH
  );
  const logoSrc = `data:image/png;base64,${logoBuf.toString("base64")}`;
  const badgeSrc = badgeBuf
    ? `data:image/png;base64,${badgeBuf.toString("base64")}`
    : null;

    const tenSrc = tenBuf ? `data:image/png;base64,${tenBuf.toString("base64")}` : null;
// Width read from the PNG itself. Divide by 2 only if it was exported at 2x.
const tenPxW = tenBuf ? tenBuf.readUInt32BE(16) : 0;
const tenPxH = tenBuf ? tenBuf.readUInt32BE(20) : 0;
const tenScale = tenPxW > 500 ? 2 : 1;
const tenW = Math.round(tenPxW / tenScale);
const tenH = Math.round(tenPxH / tenScale);

  const cardTitle = data ? `My${data.preview.short}` : "MyQode";
  const rows = data?.rows ?? [];

  // Headline text (Figma: 164px, ExtraBold, line-height 100%, spacing -2%)
  const big = (
    text: string,
    left: number,
    top: number,
    color: string,
    dx = 0,
    dy = 0
  ) => (
    <div
      key={`${text}-${color}-${dx}`}
      style={{
        position: "absolute",
        left: left + dx,
        top: top + dy,
        display: "flex",
        fontSize: 164,
        fontWeight: 800,
        lineHeight: 1,
        letterSpacing: -3,
        color,
      }}
    >
      {text}
    </div>
  );

  // Answer block inside the black card (Figma: 32px SemiBold, #D6D6D6)
  const slot = (
    r: { label: string; value: string },
    left: number,
    top: number
  ) => (
    <div
      key={r.label}
      style={{
        position: "absolute",
        left,
        top,
        width: 390,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <span
        style={{ display: "block", fontSize: 20, fontWeight: 600, color: "#8f8f8f" }}
      >
        {r.label}
      </span>
      <span
        style={{
          display: "block",
          marginTop: 2,
          fontSize: 32,
          fontWeight: 600,
          lineHeight: 1.25,
          color: "#d6d6d6",
        }}
      >
        {r.value}
      </span>
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#fdfdfd",
          fontFamily: "Montserrat",
        }}
      >
        {/* MY */}
        {big("MY", 78, 73, "#d2d2d2")}

        {tenSrc ? (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={tenSrc}
    width={tenW}
    height={tenH}
    alt=""
    style={{ position: "absolute", left: 390, top: 60 }}
  />
) : (
  big("10%", 393, 68, "#d2d2d2")
)}

        {/* QODE */}
        {big("QODE", 70, 199, "#d2d2d2")}

        {/* Logo, top right */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          width={logoW}
          height={logoH}
          alt=""
          style={{ position: "absolute", right: 54, top: 75 }}
        />

        {/* Pastel cyan: 960x540, rotated 6deg counter-clockwise */}
        <div
          style={{
            position: "absolute",
            left: 96,
            top: 411,
            width: 960,
            height: 540,
            borderRadius: 60,
            background: "#e0fbfc",
            transform: "rotate(-6deg)",
          }}
        />

        {/* Pastel lavender: 946x513, rotated 7deg clockwise */}
        <div
          style={{
            position: "absolute",
            left: 58,
            top: 445,
            width: 946,
            height: 513,
            borderRadius: 60,
            background: "#ebddfb",
            transform: "rotate(7deg)",
          }}
        />

        {/* Black card: 939x494 at (87,444), radius 56 */}
        <div
          style={{
            position: "absolute",
            left: 87,
            top: 444,
            width: 939,
            height: 494,
            display: "flex",
            borderRadius: 56,
            overflow: "hidden",
            background: "#000000",
            boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
          }}
        >
          {/* Two stripes: 66px wide, white at 13%, rotated 43deg */}
          <div
            style={{
              position: "absolute",
              left: 288 - 33,
              top: 250 - 550,
              width: 66,
              height: 1100,
              background: "rgba(255,255,255,0.13)",
              transform: "rotate(43deg)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 600 - 33,
              top: 250 - 550,
              width: 66,
              height: 1100,
              background: "rgba(255,255,255,0.13)",
              transform: "rotate(43deg)",
            }}
          />

          {/* Card title: 84px Bold white */}
          <div
            style={{
              position: "absolute",
              left: 72,
              top: 46,
              display: "flex",
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1,
              color: "#ffffff",
            }}
          >
            {cardTitle}
          </div>

          {/* MBQ badge */}
          {badgeSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={badgeSrc}
              width={106}
              height={106}
              alt=""
              style={{ position: "absolute", left: 805, top: 36 }}
            />
          )}

          {/* Four answers from the preview */}
          {rows[0] && slot(rows[0], 72, 160)}
          {rows[1] && slot(rows[1], 499, 160)}
          {rows[2] && slot(rows[2], 72, 315)}
          {rows[3] && slot(rows[3], 499, 315)}
        </div>

        {/* Footer: 30px SemiBold #A59E9E */}
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 1022,
            display: "flex",
            fontSize: 30,
            fontWeight: 600,
            color: "#a59e9e",
          }}
        >
          A little lifestyle check, not a medical checkup!
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts: [
        { name: "Montserrat", data: extraBold, weight: 800, style: "normal" },
        { name: "Montserrat", data: bold, weight: 700, style: "normal" },
        { name: "Montserrat", data: semiBold, weight: 600, style: "normal" },
      ],
    }
  );
}