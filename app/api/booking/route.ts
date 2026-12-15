import { NextResponse, type NextRequest } from "next/server";
import { business } from "@/data/business";
import en from "@/i18n/en";
import { bookingText, carSlugs, minDays, newRef, placeIds, quoteFor, returnPlaceIds, type BookingRecord } from "@/lib/booking";
import { validateBooking, type BookingInput, type Field } from "@/lib/validate";
import { rateLimited, sendEmail, sendWhatsAppAlert, verifyTurnstile } from "@/lib/server/notify";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function clean(raw: Record<string, unknown>): BookingInput {
  const extrasRaw = (raw.extras && typeof raw.extras === "object" ? raw.extras : {}) as Record<string, unknown>;
  const extras: Record<string, number> = {};
  for (const [k, v] of Object.entries(extrasRaw).slice(0, 20)) {
    const n = Number(v);
    if (Number.isFinite(n) && n > 0) extras[k.slice(0, 40)] = Math.floor(n);
  }
  const a = (raw.attribution && typeof raw.attribution === "object" ? raw.attribution : {}) as Record<string, unknown>;
  const attribution: BookingInput["attribution"] = {};
  for (const k of ["utm_source", "utm_campaign", "gclid"] as const) {
    const v = str(a[k], 150);
    if (v) attribution[k] = v;
  }
  return {
    pickupPlace: str(raw.pickupPlace, 40),
    returnPlace: str(raw.returnPlace, 40),
    pickupDate: str(raw.pickupDate, 10),
    pickupTime: str(raw.pickupTime, 5),
    returnDate: str(raw.returnDate, 10),
    returnTime: str(raw.returnTime, 5),
    car: str(raw.car, 60),
    extras,
    name: str(raw.name, 100),
    phone: str(raw.phone, 30),
    email: str(raw.email, 254),
    flight: str(raw.flight, 10),
    message: str(raw.message, 1000),
    lang: raw.lang === "fr" ? "fr" : "en",
    src: str(raw.src, 12).replace(/[^A-Z0-9-]/gi, ""),
    attribution,
  };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 20_000) return NextResponse.json({ ok: false, error: "validation" }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  // Spam: honeypot filled in, or form sent in under 3 seconds. Pretend it worked.
  const elapsed = Number(body.elapsed);
  if (str(body.hp, 200) || !Number.isFinite(elapsed) || elapsed < 3000) {
    return NextResponse.json({ ok: true, ref: newRef() });
  }

  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate" }, { status: 429 });

  if (!(await verifyTurnstile(str(body.token, 2048) || undefined, ip === "unknown" ? null : ip))) {
    return NextResponse.json({ ok: false, error: "captcha" }, { status: 400 });
  }

  const input = clean((body.input ?? {}) as Record<string, unknown>);
  // 36 hours of tolerance: the visitor's clock and time zone may differ from the server's.
  const errors = validateBooking(input, { minPickup: Date.now() - 36 * 3600 * 1000, placeIds, returnPlaceIds, carSlugs, minDays });
  const fields = Object.keys(errors) as Field[];
  if (fields.length) return NextResponse.json({ ok: false, error: "validation", fields }, { status: 400 });

  // The price is always recomputed on the server from the data files.
  const record: BookingRecord = {
    ref: newRef(),
    status: "requested",
    createdAt: new Date().toISOString(),
    input,
    quote: quoteFor(input),
  };

  const summary = bookingText(input, record.quote, en, record.ref);
  const extra = [
    `Phone: ${input.phone}`,
    `Website language: ${input.lang.toUpperCase()}`,
    `Came from page: ${input.src || "unknown"}`,
    input.attribution?.utm_source ? `utm_source: ${input.attribution.utm_source}` : null,
    input.attribution?.utm_campaign ? `utm_campaign: ${input.attribution.utm_campaign}` : null,
    input.attribution?.gclid ? `gclid: ${input.attribution.gclid}` : null,
    "",
    "This is a REQUEST. It is not confirmed until you reply to the customer.",
  ]
    .filter((l) => l !== null)
    .join("\n");
  const text = `${summary}\n${extra}`;
  const phoneDigits = input.phone.replace(/[^\d]/g, "").replace(/^00/, "");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:16px;line-height:1.5">
<h2 style="margin:0 0 12px">New booking request ${esc(record.ref)}</h2>
<pre style="font-family:inherit;white-space:pre-wrap;margin:0">${esc(text)}</pre>
<p><a href="https://wa.me/${esc(phoneDigits)}">Reply on WhatsApp</a> · <a href="mailto:${esc(input.email)}">Reply by email</a></p>
</div>`;

  const subject = `Booking request ${record.ref}: ${input.pickupDate} → ${input.returnDate} (${input.src || "WEB"})`;
  const mail = await sendEmail({ subject, text, html, replyTo: input.email });

  if (!mail.ok) {
    if (mail.reason === "not_configured" && process.env.NODE_ENV !== "production") {
      console.log("\n[booking] Email not configured. Request:\n" + text + "\n");
    } else {
      return NextResponse.json({ ok: false, error: "server" }, { status: 503 });
    }
  }

  await sendWhatsAppAlert(`New booking request for ${business.name ?? "your agency"}\n${summary}\nPhone: ${input.phone}`);

  // ── Payment, later ──────────────────────────────────
  // Here you could create a payment for record.quote.total and return its URL.

  return NextResponse.json({ ok: true, ref: record.ref });
}
