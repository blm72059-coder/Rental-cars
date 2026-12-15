// dataLayer events for Google Tag Manager.
// RULE: never send names, phone numbers or emails. Only the fields below are allowed.

export type TrackEvent = "view_car" | "start_booking" | "submit_booking" | "click_whatsapp" | "click_phone";

type Params = {
  page?: string;
  car?: string;
  total_price?: number | null;
  currency?: string;
  language?: string;
  method?: "form" | "whatsapp";
};

const ALLOWED = new Set(["page", "car", "total_price", "currency", "language", "method"]);

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

export function track(event: TrackEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(params)) if (ALLOWED.has(k) && v !== undefined) clean[k] = v;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page: window.location.pathname, ...clean });
}

// ── Consent and attribution ─────────────────────────────────

export type ConsentState = "granted" | "denied" | null;
const CONSENT_KEY = "consent.v1";
const ATTR_KEY = "attribution.v1";
const ATTR_PARAMS = ["utm_source", "utm_campaign", "gclid"] as const;
export type Attribution = Partial<Record<(typeof ATTR_PARAMS)[number], string>>;

export function readConsent(): ConsentState {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function writeConsent(v: "granted" | "denied") {
  try {
    localStorage.setItem(CONSENT_KEY, v);
    if (v === "denied") localStorage.removeItem(ATTR_KEY);
  } catch {}
}

/** Kept in memory until consent, then saved. */
let pendingAttribution: Attribution | null = null;

export function captureAttributionFromUrl() {
  if (typeof window === "undefined") return;
  const q = new URLSearchParams(window.location.search);
  const found: Attribution = {};
  for (const k of ATTR_PARAMS) {
    const v = q.get(k);
    if (v) found[k] = v.slice(0, 150);
  }
  if (Object.keys(found).length) pendingAttribution = found;
  if (readConsent() === "granted") persistAttribution();
}

export function persistAttribution() {
  if (!pendingAttribution) return;
  try {
    localStorage.setItem(ATTR_KEY, JSON.stringify({ ...pendingAttribution, at: Date.now() }));
  } catch {}
}

/** Returns saved attribution only when the visitor accepted cookies. */
export function getAttribution(): Attribution {
  if (readConsent() !== "granted") return {};
  try {
    const raw = localStorage.getItem(ATTR_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw) as Attribution & { at?: number };
    if (data.at && Date.now() - data.at > 30 * 24 * 3600 * 1000) return {};
    const out: Attribution = {};
    for (const k of ATTR_PARAMS) if (typeof data[k] === "string") out[k] = data[k];
    return out;
  } catch {
    return {};
  }
}
