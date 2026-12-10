import { NextRequest, NextResponse } from "next/server";
import { STRAPI_URL } from "@/lib/strapi";

// Referral link landing: /r/{trackingCode} -> logs the visit, remembers the coupon, goes home.
export async function GET(req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const visitorId = req.cookies.get("mbq_vid")?.value ?? crypto.randomUUID();
  const res = NextResponse.redirect(new URL("/", req.url));
  res.cookies.set("mbq_vid", visitorId, { maxAge: 365 * 86400, path: "/", sameSite: "lax" });
  try {
    const r = await fetch(`${STRAPI_URL}/api/referral/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        trackingCode: code,
        visitorId,
        landingUrl: req.url,
        userAgent: req.headers.get("user-agent"),
      }),
    });
    if (r.ok) {
      const d = await r.json();
      res.cookies.set("mbq_ref", d.couponCode, { maxAge: d.attributionDays * 86400, path: "/", sameSite: "lax" });
    }
  } catch {}
  return res;
}