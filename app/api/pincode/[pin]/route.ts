import { NextResponse } from "next/server";

/* GET /api/pincode/400001
   Looks the pincode up on India Post's public API and returns a small,
   cleaned-up list. Doing it on the server means the browser never calls a
   third party directly, and answers are cached for a day.
   Response: { areas: [{ name, district, state, delivery }] }  (empty = not found)
   Errors:   502 { error: "unavailable" } when India Post can't be reached. */

const PIN_RE = /^[1-9]\d{5}$/;

type PostOffice = {
  Name?: string;
  District?: string;
  State?: string;
  DeliveryStatus?: string;
};

const clean = (s: string | undefined) => (s ?? "").replace(/\s+/g, " ").trim();

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ pin: string }> }
) {
  const { pin } = await params;
  if (!PIN_RE.test(pin)) {
    return NextResponse.json({ error: "invalid pincode" }, { status: 400 });
  }

  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`, {
      next: { revalidate: 60 * 60 * 24 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`upstream ${res.status}`);

    const data: { Status?: string; PostOffice?: PostOffice[] | null }[] =
      await res.json();
    const offices = data?.[0]?.PostOffice;

    if (data?.[0]?.Status !== "Success" || !Array.isArray(offices)) {
      return NextResponse.json({ areas: [] });
    }

    // One entry per area name, sorted A to Z
    const byName = new Map<
      string,
      { name: string; district: string; state: string; delivery: boolean }
    >();
    for (const o of offices) {
      const name = clean(o.Name);
      if (!name || byName.has(name)) continue;
      byName.set(name, {
        name,
        district: clean(o.District),
        state: clean(o.State),
        delivery: o.DeliveryStatus === "Delivery",
      });
    }
    const areas = [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));

    return NextResponse.json(
      { areas },
      { headers: { "Cache-Control": "public, max-age=86400" } }
    );
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }
}