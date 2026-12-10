import { NextResponse } from "next/server";
import { STRAPI_URL } from "@/lib/strapi";
import { priceItems } from "@/lib/pricing";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const priced = priceItems(body?.items);
  if (!priced || !body?.code) {
    return NextResponse.json({ valid: false, message: "Invalid request." }, { status: 400 });
  }

  try {
    const r = await fetch(`${STRAPI_URL}/api/referral/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        code: String(body.code),
        items: priced.items.map((i) => ({
          productId: `${i.id}-${i.plan}`, // matches the CMS sku, e.g. "muscle-lite"
          unitPrice: i.unitPrice,
          quantity: i.qty,
        })),
      }),
    });
    const data = await r.json().catch(() => null);
    if (!r.ok || !data) {
      console.error(`[referral/validate] CMS replied ${r.status} from ${STRAPI_URL}`, data);
      throw new Error("bad response");
    }
    return NextResponse.json(data);
  } catch (e) {
    console.error("[referral/validate] failed:", (e as Error).message, (e as { cause?: unknown }).cause ?? "");
    return NextResponse.json(
      { valid: false, message: "We couldn't check the code right now." },
      { status: 502 },
    );
  }
}