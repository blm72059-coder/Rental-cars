// Pure booking validation, shared by the browser form and the API route.
// No imports, so it can be tested on its own.

export type BookingInput = {
  pickupPlace: string;
  returnPlace: string;
  pickupDate: string; // YYYY-MM-DD
  pickupTime: string; // HH:MM
  returnDate: string;
  returnTime: string;
  car: string;
  extras: Record<string, number>;
  name: string;
  phone: string;
  email: string;
  flight: string;
  message: string;
  lang: "en" | "fr";
  src: string; // page code the visitor came from, e.g. "TGZ"
  attribution?: { utm_source?: string; utm_campaign?: string; gclid?: string };
};

export type Field =
  | "pickupPlace"
  | "returnPlace"
  | "pickupDate"
  | "returnDate"
  | "duration"
  | "car"
  | "name"
  | "phone"
  | "email"
  | "flight";
export type Errors = Partial<Record<Field, true>>;

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Date + time as a number of ms, read as "wall clock" time (no time zone). */
export function parseDateTime(date: string, time: string): number | null {
  if (!DATE.test(date) || !TIME.test(time)) return null;
  const [y, m, d] = date.split("-").map(Number);
  const [h, min] = time.split(":").map(Number);
  const ms = Date.UTC(y, m - 1, d, h, min);
  const check = new Date(ms);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) return null;
  return ms;
}

export function isValidPhone(raw: string): boolean {
  const s = raw.replace(/[\s.\-()]/g, "");
  return /^(\+|00)?[1-9]\d{7,14}$/.test(s) || /^0[5-7]\d{8}$/.test(s);
}

export function isValidEmail(raw: string): boolean {
  const s = raw.trim();
  return s.length <= 254 && /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(s);
}

export function isValidFlight(raw: string): boolean {
  const s = raw.trim();
  return s === "" || /^[A-Z0-9]{2,3}\s?\d{1,4}[A-Z]?$/i.test(s);
}

type Options = {
  /** Earliest allowed pick-up, from parseDateTime(). */
  minPickup: number;
  /** Places where the car can be collected. */
  placeIds: string[];
  /** Places where the car can be returned (defaults to placeIds). */
  returnPlaceIds?: string[];
  /** Shortest rental in days (every started 24 hours counts as a day). */
  minDays?: number;
  carSlugs: string[];
  /** Validate only the fields of steps 1..step. */
  step?: 1 | 2 | 3;
};

export function validateBooking(input: BookingInput, opts: Options): Errors {
  const step = opts.step ?? 3;
  const e: Errors = {};
  if (!opts.placeIds.includes(input.pickupPlace)) e.pickupPlace = true;
  if (!(opts.returnPlaceIds ?? opts.placeIds).includes(input.returnPlace)) e.returnPlace = true;
  const start = parseDateTime(input.pickupDate, input.pickupTime);
  const end = parseDateTime(input.returnDate, input.returnTime);
  if (start === null || start < opts.minPickup) e.pickupDate = true;
  if (end === null || (start !== null && end <= start)) e.returnDate = true;
  else if (start !== null && opts.minDays && Math.ceil((end - start) / 86_400_000 - 1e-9) < opts.minDays) e.duration = true;
  if (step >= 2 && !opts.carSlugs.includes(input.car)) e.car = true;
  if (step >= 3) {
    const name = input.name.trim();
    if (name.length < 2 || name.length > 100) e.name = true;
    if (!isValidPhone(input.phone)) e.phone = true;
    if (!isValidEmail(input.email)) e.email = true;
    if (!isValidFlight(input.flight)) e.flight = true;
  }
  return e;
}
