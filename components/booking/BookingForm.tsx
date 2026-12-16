"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { cars } from "@/data/cars";
import { packs } from "@/data/packs";
import { business } from "@/data/business";
import {
  bookingText,
  carLabel,
  carSlugs,
  daysLabel,
  carDailyPrice,
  minDays,
  offeredExtras,
  pickupPlaces,
  placeIds,
  quoteFor,
  returnPlaceIds,
  returnPlaces,
  type BookT,
} from "@/lib/booking";
import { parseDateTime, validateBooking, type BookingInput, type Errors, type Field } from "@/lib/validate";
import { money } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import { getAttribution, track } from "@/lib/track";
import { Icon } from "@/components/ui/Icon";
import { Turnstile } from "./Turnstile";
import type { Dict } from "@/lib/i18n";

type Props = {
  lang: "en" | "fr";
  t: BookT;
  common: Dict["common"];
  privacyHref: string;
  homeHref: string;
};

type Step = 1 | 2 | 3;

const TIMES = Array.from({ length: 48 }, (_, i) => `${String(Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`);

function localNow() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
  };
}

const emptyInput = (lang: "en" | "fr"): BookingInput => ({
  pickupPlace: "",
  returnPlace: "",
  pickupDate: "",
  pickupTime: "10:00",
  returnDate: "",
  returnTime: "10:00",
  car: "",
  extras: {},
  name: "",
  phone: "",
  email: "",
  flight: "",
  message: "",
  lang,
  src: "",
});

const STEP_FIELDS: Record<Step, Field[]> = {
  1: ["pickupPlace", "returnPlace", "pickupDate", "returnDate", "duration"],
  2: ["car"],
  3: ["name", "phone", "email", "flight"],
};


// Email sending is off until NEXT_PUBLIC_EMAIL_BOOKING=1 is set (see README, section 4).
const EMAIL_BOOKING = process.env.NEXT_PUBLIC_EMAIL_BOOKING === "1";
export function BookingForm({ lang, t, common, privacyHref, homeHref }: Props) {
  const b = t.pages.book;
  const id = useId();
  const [input, setInput] = useState<BookingInput>(() => emptyInput(lang));
  const [returnTouched, setReturnTouched] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [ref, setRef] = useState<string | null>(null);
  const [waOpened, setWaOpened] = useState(false);
  const [minDate, setMinDate] = useState<string | undefined>();
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const startTracked = useRef(false);

  // Read the search box / car / pack choices from the URL, once.
  useEffect(() => {
    startedAt.current = Date.now();
    setMinDate(localNow().date);
    const q = new URLSearchParams(window.location.search);
    const next = emptyInput(lang);
    const pack = packs.find((p) => p.id === q.get("pack"));
    const place = q.get("place") ?? pack?.place ?? null;
    if (place && placeIds.includes(place)) {
      next.pickupPlace = place;
      if (returnPlaceIds.includes(place)) next.returnPlace = place;
    }
    const from = q.get("from");
    const to = q.get("to");
    if (from && /^\d{4}-\d{2}-\d{2}$/.test(from)) next.pickupDate = from;
    if (to && /^\d{4}-\d{2}-\d{2}$/.test(to)) next.returnDate = to;
    const car = q.get("car");
    if (car && carSlugs.includes(car)) next.car = car;
    else if (pack) next.car = pack.car;
    if (pack) for (const e of pack.extras) next.extras[e] = 1;
    next.src = (q.get("src") ?? "").replace(/[^A-Z0-9-]/gi, "").slice(0, 12).toUpperCase();
    setInput(next);
    if (!startTracked.current) {
      startTracked.current = true;
      track("start_booking", { page: next.src || "BOOK", car: next.car || undefined });
    }
  }, [lang]);

  // Move focus to the step title when the step changes (not on first load).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, status]);

  const set = useCallback(<K extends keyof BookingInput>(key: K, value: BookingInput[K]) => {
    setInput((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "pickupPlace" && !returnTouched && returnPlaceIds.includes(value as string)) next.returnPlace = value as string;
      return next;
    });
    setErrors((prev) => {
      const field = (key === "pickupTime" ? "pickupDate" : key === "returnTime" ? "returnDate" : key) as Field;
      const dateKey = ["pickupDate", "pickupTime", "returnDate", "returnTime"].includes(key as string);
      if (!prev[field] && !(dateKey && prev.duration)) return prev;
      const copy = { ...prev };
      delete copy[field];
      if (dateKey) delete copy.duration;
      return copy;
    });
  }, [returnTouched]);

  const q = useMemo(() => quoteFor(input), [input]);
  const datesOk = parseDateTime(input.pickupDate, input.pickupTime) !== null && q.days > 0;
  const waCode = input.src ? `BOOK-${input.src}` : "BOOK";
  const waHref = whatsappUrl(bookingText(input, q, t, ref ?? undefined), waCode);

  function minPickup() {
    const now = localNow();
    return (parseDateTime(now.date, now.time) ?? 0) - 15 * 60 * 1000;
  }

  function check(upTo: Step, opts: { forWhatsapp?: boolean } = {}): boolean {
    const all = validateBooking(input, { minPickup: minPickup(), placeIds, returnPlaceIds, carSlugs, minDays, step: upTo });
    if (opts.forWhatsapp) {
      // Optional on WhatsApp, but checked when filled in.
      if (!input.phone.trim()) delete all.phone;
      if (!input.email.trim()) delete all.email;
    }
    setErrors(all);
    const bad = (Object.keys(all) as Field[]);
    if (bad.length === 0) {
      setFormError(null);
      return true;
    }
    setFormError(b.errors.form);
    // Go back to the first step that has an error and focus the field.
    const firstStep = ([1, 2, 3] as Step[]).find((s) => STEP_FIELDS[s].some((f) => all[f])) ?? upTo;
    if (firstStep !== step) setStep(firstStep);
    const firstField = STEP_FIELDS[firstStep].find((f) => all[f]);
    setTimeout(() => document.getElementById(`${id}-${firstField}`)?.focus(), 50);
    return false;
  }

  function next() {
    if (check(step)) setStep((s) => (s < 3 ? ((s + 1) as Step) : s));
  }

  async function send() {
    if (status === "sending" || !check(3)) return;
    setStatus("sending");
    setFormError(null);
    try {
      const token = (document.querySelector('[name="cf-turnstile-response"]') as HTMLInputElement | null)?.value;
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: { ...input, attribution: getAttribution() },
          hp: honeypot.current?.value ?? "",
          elapsed: Date.now() - startedAt.current,
          token,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; ref?: string; error?: string; fields?: Field[] };
      if (res.ok && data.ok) {
        setRef(data.ref ?? null);
        setStatus("sent");
        track("submit_booking", { page: input.src || "BOOK", car: input.car, total_price: q.total, currency: business.currency, method: "form" });
        return;
      }
      setStatus("idle");
      if (data.error === "validation" && data.fields?.length) {
        const e: Errors = {};
        for (const f of data.fields) e[f] = true;
        setErrors(e);
        setFormError(b.errors.form);
      } else if (data.error === "rate") setFormError(b.errors.rate);
      else if (data.error === "captcha") setFormError(b.errors.captcha);
      else setFormError(b.errors.server);
    } catch {
      setStatus("idle");
      setFormError(b.errors.server);
    }
  }

  function onWhatsapp(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!check(3, { forWhatsapp: true })) {
      e.preventDefault();
      return;
    }
    track("submit_booking", { page: input.src || "BOOK", car: input.car, total_price: q.total, currency: business.currency, method: "whatsapp" });
    setWaOpened(true);
  }

  // Pressing Enter on step 3 when email is off: open WhatsApp instead.
  function sendWhatsapp() {
    if (!check(3, { forWhatsapp: true })) return;
    track("submit_booking", { page: input.src || "BOOK", car: input.car, total_price: q.total, currency: business.currency, method: "whatsapp" });
    setWaOpened(true);
    window.open(waHref, "_blank", "noopener");
  }

  // ── Small render helpers ─────────────────────────────
  const err = (f: Field, msg: string) =>
    errors[f] ? (
      <p id={`${id}-${f}-err`} className="field-error">
        <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0" />
        {msg}
      </p>
    ) : null;
  const aria = (f: Field, hint?: string) => ({
    id: `${id}-${f}`,
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": [errors[f] ? `${id}-${f}-err` : "", hint ? `${id}-${f}-hint` : ""].filter(Boolean).join(" ") || undefined,
  });
  const selectClass =
    "field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22><path fill=%22%2312303a%22 d=%22M7 10l5 5 5-5z%22/></svg>')] bg-[length:1.5rem] bg-[right_0.6rem_center] bg-no-repeat pr-9";

  const m = (v: number | null) => (v === null ? common.askWhatsapp : money(v, lang));

  // ── Success screen ─────────────────────────────────
  if (status === "sent") {
    return (
      <div className="card mx-auto max-w-2xl p-6 md:p-10" role="status">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-foam text-atlantic">
          <Icon name="check" className="h-8 w-8" />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="mt-4 text-3xl focus:outline-none">
          {b.success.title}
        </h2>
        <p className="mt-3 text-lg">{b.success.text}</p>
        {ref && (
          <p className="mt-4 rounded-xl bg-sand px-4 py-3">
            {b.success.ref} <strong className="font-mono">{ref}</strong>
          </p>
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={waHref} target="_blank" rel="noopener" data-track="whatsapp" className="btn-quiet">
            <Icon name="whatsapp" /> {b.success.whatsapp}
          </a>
          <Link href={homeHref} className="btn-quiet">
            {b.success.home}
          </Link>
        </div>
      </div>
    );
  }

  const summary = (
    <Summary
      t={t}
      lang={lang}
      input={input}
      q={q}
      datesOk={datesOk}
      m={m}
    />
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
      <div>
        {/* Step indicator */}
        <ol className="mb-6 grid grid-cols-3 gap-2" aria-label={b.stepOf.replace("{n}", String(step))}>
          {b.steps.map((label, i) => {
            const n = (i + 1) as Step;
            const state = n === step ? "current" : n < step ? "done" : "todo";
            return (
              <li key={label}>
                <button
                  type="button"
                  disabled={n > step}
                  onClick={() => n < step && setStep(n)}
                  aria-current={state === "current" ? "step" : undefined}
                  className={`flex w-full flex-col items-start gap-1 border-t-4 pt-2 text-left text-[0.95rem] font-bold leading-tight ${
                    state === "todo" ? "border-ink/15 text-ink-soft" : "border-atlantic text-ink"
                  } ${state === "done" ? "cursor-pointer hover:text-atlantic" : ""}`}
                >
                  <span className="text-sm font-normal">{n}/3</span>
                  {label}
                </button>
              </li>
            );
          })}
        </ol>

        <p className="mb-5 flex gap-2.5 rounded-xl border-l-4 border-atlantic bg-shell px-4 py-3 font-bold">
          <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0 text-atlantic" />
          {b.notConfirmed}
        </p>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (step < 3) next();
            else if (EMAIL_BOOKING) void send();
            else sendWhatsapp();
          }}
          className="card p-5 md:p-7"
          aria-labelledby={`${id}-step-title`}
        >
          <h2 id={`${id}-step-title`} ref={headingRef} tabIndex={-1} className="text-2xl focus:outline-none">
            <span className="sr-only">{b.stepOf.replace("{n}", String(step))}: </span>
            {step === 1 ? b.steps[0] : step === 2 ? b.carTitle : b.steps[2]}
          </h2>

          {formError && (
            <p role="alert" className="mt-4 flex gap-2 rounded-xl bg-error/10 px-4 py-3 font-bold text-error">
              <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0" />
              {formError}
            </p>
          )}

          {/* Honeypot: hidden from people, bots fill it in. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Company
              <input ref={honeypot} type="text" name="company" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          {step === 1 && (
            <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5">
              <div className="col-span-2">
                <label htmlFor={`${id}-pickupPlace`} className="field-label">{b.pickupPlace}</label>
                <select {...aria("pickupPlace")} value={input.pickupPlace} onChange={(e) => set("pickupPlace", e.target.value)} className={selectClass}>
                  <option value="">{b.choosePlace}</option>
                  {pickupPlaces.map((p) => (
                    <option key={p.id} value={p.id}>{p.name[lang]}</option>
                  ))}
                </select>
                {err("pickupPlace", b.errors.pickupPlace)}
              </div>
              <div>
                <label htmlFor={`${id}-pickupDate`} className="field-label">{b.pickupDate}</label>
                <input type="date" min={minDate} {...aria("pickupDate")} value={input.pickupDate} onChange={(e) => set("pickupDate", e.target.value)} className="field" />
              </div>
              <div>
                <label htmlFor={`${id}-pickupTime`} className="field-label">{b.pickupTime}</label>
                <select id={`${id}-pickupTime`} value={input.pickupTime} onChange={(e) => set("pickupTime", e.target.value)} className={selectClass}>
                  {TIMES.map((x) => <option key={x}>{x}</option>)}
                </select>
              </div>
              <div className="col-span-2 -mt-3">{err("pickupDate", b.errors.pickupDate)}</div>

              <div className="col-span-2">
                <label htmlFor={`${id}-returnPlace`} className="field-label">{b.returnPlace}</label>
                <select
                  {...aria("returnPlace")}
                  value={input.returnPlace}
                  onChange={(e) => {
                    setReturnTouched(true);
                    set("returnPlace", e.target.value);
                  }}
                  className={selectClass}
                >
                  <option value="">{b.choosePlace}</option>
                  {returnPlaces.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name[lang]}
                      {p.fee ? ` (+${money(p.fee, lang)})` : ""}
                    </option>
                  ))}
                </select>
                {err("returnPlace", b.errors.returnPlace)}
              </div>
              <div>
                <label htmlFor={`${id}-returnDate`} className="field-label">{b.returnDate}</label>
                <input type="date" min={input.pickupDate || minDate} {...aria("returnDate")} value={input.returnDate} onChange={(e) => set("returnDate", e.target.value)} className="field" />
              </div>
              <div>
                <label htmlFor={`${id}-returnTime`} className="field-label">{b.returnTime}</label>
                <select id={`${id}-returnTime`} value={input.returnTime} onChange={(e) => set("returnTime", e.target.value)} className={selectClass}>
                  {TIMES.map((x) => <option key={x}>{x}</option>)}
                </select>
              </div>
              <div className="col-span-2 -mt-3">
                {err("returnDate", b.errors.returnDate)}
                {err("duration", b.errors.duration)}
              </div>
            </div>
          )}

          {step === 2 && (
            <fieldset className="mt-5" aria-describedby={errors.car ? `${id}-car-err` : undefined}>
              <legend className="sr-only">{b.carTitle}</legend>
              {err("car", b.errors.car)}
              <div className="mt-2 grid gap-3">
                {cars.map((car, i) => {
                  const checked = input.car === car.slug;
                  const carQuote = quoteFor({ ...input, car: car.slug, extras: {} });
                  return (
                    <label
                      key={car.slug}
                      className={`flex cursor-pointer gap-4 rounded-2xl border-2 p-4 transition-colors ${
                        checked ? "border-atlantic bg-foam/60" : "border-ink/15 hover:border-atlantic/60"
                      }`}
                    >
                      <input
                        type="radio"
                        name="car"
                        id={i === 0 ? `${id}-car` : undefined}
                        value={car.slug}
                        checked={checked}
                        onChange={() => set("car", car.slug)}
                        className="mt-1.5 h-5 w-5 shrink-0 accent-[var(--color-atlantic)]"
                      />
                      <span className="flex-1">
                        <span className="block text-lg font-bold">
                          {car.model}
                          {car.year ? <span className="font-normal text-ink-soft"> ({car.year})</span> : null}
                        </span>
                        <span className="mt-2 flex flex-wrap gap-2">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[0.95rem] font-bold ${car.gearbox === "automatic" ? "bg-atlantic text-white" : "bg-foam text-ink"}`}>
                            <Icon name="gear" className="h-4 w-4" />
                            {car.gearbox === "manual" ? common.manual : common.automatic}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-0.5 text-[0.95rem] font-bold ring-1 ring-ink/15">
                            <Icon name="fuel" className="h-4 w-4 text-atlantic" />
                            {common.fuels[car.fuel]}
                          </span>
                          {car.seats ? <span className="inline-flex items-center rounded-full bg-sand px-2.5 py-0.5 text-[0.95rem] ring-1 ring-ink/15">{common.seats.replace("{n}", String(car.seats))}</span> : null}
                        </span>
                        <span className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                          <span>
                            <strong>{m(carDailyPrice(car, q.days, input.pickupDate))}</strong> {t.pages.book.perDay}
                          </span>
                          {datesOk && (
                            <span>
                              {b.forDays.replace("{total}", m(carQuote.carTotal)).replace("{days}", daysLabel(q.days, t))}
                            </span>
                          )}
                          <span className="text-ink-soft">
                            {common.refundableDeposit}: {car.deposit === 0 ? common.noDeposit : m(car.deposit)}
                          </span>
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <div className="mt-5 space-y-8">
              <fieldset>
                <legend className="text-xl font-bold">{b.extrasTitle}</legend>
                <ul className="mt-3 grid gap-3">
                  {offeredExtras.map((e) => {
                    const qty = input.extras[e.id] ?? 0;
                    const price = (
                      <span className="text-ink-soft">
                        {m(e.price)} {e.per === "day" ? b.perDay : b.perRental}
                      </span>
                    );
                    const update = (n: number) => set("extras", { ...input.extras, [e.id]: n });
                    return (
                      <li key={e.id} className="rounded-2xl border-2 border-ink/15 p-4">
                        {e.maxQuantity === 1 ? (
                          <label className="flex cursor-pointer gap-3">
                            <input
                              type="checkbox"
                              checked={qty > 0}
                              onChange={(ev) => update(ev.target.checked ? 1 : 0)}
                              className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-atlantic)]"
                            />
                            <span>
                              <span className="block font-bold">{e.name[lang]}</span>
                              <span className="block">{e.description[lang]}</span>
                              {price}
                            </span>
                          </label>
                        ) : (
                          <div className="flex items-start justify-between gap-3">
                            <span>
                              <span className="block font-bold" id={`${id}-x-${e.id}`}>{e.name[lang]}</span>
                              <span className="block">{e.description[lang]}</span>
                              {price}
                            </span>
                            <label className="shrink-0">
                              <span className="sr-only">{b.quantity}: {e.name[lang]}</span>
                              <select value={qty} onChange={(ev) => update(Number(ev.target.value))} className={`${selectClass} !w-20`}>
                                {Array.from({ length: e.maxQuantity + 1 }, (_, n) => (
                                  <option key={n} value={n}>{n}</option>
                                ))}
                              </select>
                            </label>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </fieldset>

              <fieldset className="grid gap-5">
                <legend className="mb-3 text-xl font-bold">{b.detailsTitle}</legend>
                <Text label={b.name} f="name" aria={aria} value={input.name} onChange={(v) => set("name", v)} autoComplete="name" error={err("name", b.errors.name)} />
                <Text
                  label={b.phone}
                  f="phone"
                  aria={aria}
                  type="tel"
                  inputMode="tel"
                  value={input.phone}
                  onChange={(v) => set("phone", v)}
                  autoComplete="tel"
                  hint={b.phoneHint}
                  hintId={`${id}-phone-hint`}
                  error={err("phone", b.errors.phone)}
                />
                <Text
                  label={b.email}
                  f="email"
                  aria={aria}
                  type="email"
                  inputMode="email"
                  value={input.email}
                  onChange={(v) => set("email", v)}
                  autoComplete="email"
                  error={err("email", b.errors.email)}
                />
                <Text
                  label={b.flight}
                  f="flight"
                  aria={aria}
                  value={input.flight}
                  onChange={(v) => set("flight", v.toUpperCase())}
                  autoComplete="off"
                  hint={b.flightHint}
                  hintId={`${id}-flight-hint`}
                  error={err("flight", b.errors.flight)}
                />
                <div>
                  <label htmlFor={`${id}-message`} className="field-label">{b.message}</label>
                  <p id={`${id}-message-hint`} className="mb-1.5 text-[0.95rem] text-ink-soft">{b.messageHint}</p>
                  <textarea
                    id={`${id}-message`}
                    aria-describedby={`${id}-message-hint`}
                    value={input.message}
                    maxLength={1000}
                    rows={3}
                    onChange={(e) => set("message", e.target.value)}
                    className="field py-2.5"
                  />
                </div>
              </fieldset>

              <Turnstile />

              <div>
                {EMAIL_BOOKING ? (
                  <>
                    <p className="font-bold">{b.choiceIntro}</p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <button type="submit" disabled={status === "sending"} className="btn-book w-full cursor-pointer disabled:opacity-70">
                        {status === "sending" ? b.sending : b.send}
                      </button>
                      <a href={waHref} target="_blank" rel="noopener" onClick={onWhatsapp} data-track="whatsapp" className="btn-quiet w-full">
                        <Icon name="whatsapp" /> {b.orWhatsapp}
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <p>{b.waIntro}</p>
                    <a href={waHref} target="_blank" rel="noopener" onClick={onWhatsapp} data-track="whatsapp" className="btn-book mt-3 w-full">
                      <Icon name="whatsapp" /> {b.sendWhatsapp}
                    </a>
                  </>
                )}
                {waOpened && (
                  <p role="status" className="mt-4 rounded-xl bg-foam p-4 font-bold">
                    {b.waOpened}
                  </p>
                )}
                <p className="mt-4 text-[0.95rem] text-ink-soft">
                  {b.privacy} <Link href={privacyHref}>{b.privacyLink}</Link>
                </p>
              </div>
            </div>
          )}

          <div className={`mt-8 flex gap-3 ${step === 3 ? "justify-start" : "justify-between"}`}>
            {step > 1 && (
              <button type="button" onClick={() => setStep((s) => (s - 1) as Step)} className="btn-quiet cursor-pointer">
                {b.back}
              </button>
            )}
            {step < 3 && (
              <button type="submit" className="btn-book ml-auto cursor-pointer">
                {b.next} <Icon name="arrow" />
              </button>
            )}
          </div>
        </form>

        {/* Summary on phones and tablets */}
        <div className="mt-6 lg:hidden">{summary}</div>
      </div>

      {/* Summary on desktop */}
      <aside className="hidden lg:sticky lg:top-28 lg:block">{summary}</aside>

      {/* Bottom bar on phones: total always visible */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-shell/95 px-4 pt-2.5 backdrop-blur md:hidden"
        style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <p aria-live="polite" className="leading-tight">
            <span className="block text-sm text-ink-soft">{b.totalShort}{datesOk ? ` · ${daysLabel(q.days, t)}` : ""}</span>
            <strong className="font-display text-xl">{datesOk && input.car ? m(q.total) : "—"}</strong>
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener"
            data-track="whatsapp"
            className="btn-quiet !min-h-11 !px-4"
          >
            <Icon name="whatsapp" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function Text({
  label,
  f,
  aria,
  value,
  onChange,
  type = "text",
  inputMode,
  autoComplete,
  hint,
  hintId,
  error,
}: {
  label: string;
  f: Field;
  aria: (f: Field, hint?: string) => Record<string, unknown>;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  inputMode?: "tel" | "email" | "text";
  autoComplete?: string;
  hint?: string;
  hintId?: string;
  error: ReactNode;
}) {
  const a = aria(f, hint);
  return (
    <div>
      <label htmlFor={a.id as string} className="field-label">{label}</label>
      {hint && <p id={hintId} className="mb-1.5 text-[0.95rem] text-ink-soft">{hint}</p>}
      <input {...a} type={type} inputMode={inputMode} autoComplete={autoComplete} value={value} onChange={(e) => onChange(e.target.value)} className="field" />
      {error}
    </div>
  );
}

function Summary({
  t,
  lang,
  input,
  q,
  datesOk,
  m,
}: {
  t: BookT;
  lang: "en" | "fr";
  input: BookingInput;
  q: ReturnType<typeof quoteFor>;
  datesOk: boolean;
  m: (v: number | null) => string;
}) {
  const b = t.pages.book;
  const chosen = offeredExtras.filter((e) => (input.extras[e.id] ?? 0) > 0);
  return (
    <section aria-labelledby="summary-title" className="card p-5">
      <h2 id="summary-title" className="text-2xl">{b.summary}</h2>
      {!datesOk ? (
        <p className="mt-3 text-ink-soft">{b.chooseDates}</p>
      ) : (
        <dl className="mt-4 space-y-2.5">
          <Row
            label={input.car ? b.carLine.replace("{car}", carLabel(input.car, t)).replace("{days}", daysLabel(q.days, t)).replace("{price}", m(q.pricePerDay)) : b.noCar}
            value={input.car ? m(q.carTotal) : "—"}
          />
          {chosen.map((e) => {
            const n = input.extras[e.id];
            const line = e.price === null ? null : e.price * n * (e.per === "day" ? q.days : 1);
            return <Row key={e.id} label={`${e.name[lang]}${n > 1 ? ` ×${n}` : ""}`} value={m(line)} />;
          })}
          <Row label={b.deliveryLine} value={q.deliveryTotal === 0 ? b.free : m(q.deliveryTotal)} />
          <Row label={b.total} value={input.car ? m(q.total) : "—"} strong />
        </dl>
      )}
      <div className="mt-5 rounded-xl bg-sand px-4 py-3">
        <p className="font-bold">
          {input.car && q.deposit === 0 ? b.noDeposit : `${b.deposit}: ${input.car ? m(q.deposit) : "—"}`}
        </p>
        {!(input.car && q.deposit === 0) && <p className="text-[0.95rem] text-ink-soft">{b.depositNote}</p>}
      </div>
      {datesOk && input.car && !q.complete && (
        <p className="mt-4 text-[0.95rem]">
          {b.incomplete}
        </p>
      )}
    </section>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 ${strong ? "border-t-2 border-ink pt-3 text-xl font-bold" : ""}`}>
      <dt className={strong ? "" : "text-ink-soft"}>
        {label}
      </dt>
      <dd className={`text-right ${strong ? "font-display" : "font-bold"}`}>
        {value}
      </dd>
    </div>
  );
}
