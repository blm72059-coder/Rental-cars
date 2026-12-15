"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";

type Labels = {
  title: string;
  place: string;
  choose: string;
  pickup: string;
  dropoff: string;
  submit: string;
  errPlace: string;
  errPickup: string;
  errDropoff: string;
  errMinDays: string;
};

type Props = {
  action: string; // /book or /fr/book
  places: { id: string; name: string }[];
  defaultPlace?: string;
  labels: Labels;
  page: string;
  /** Minimum rental length in days (business.minDays). */
  minDays?: number;
};

export function todayIso() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

export function SearchBox({ action, places, defaultPlace = "", labels, page, minDays = 1 }: Props) {
  const id = useId();
  const router = useRouter();
  const [min, setMin] = useState<string | undefined>(undefined);
  const [place, setPlace] = useState(defaultPlace);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [errors, setErrors] = useState<Partial<Record<"place" | "from" | "to", string>>>({});

  useEffect(() => setMin(todayIso()), []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const today = todayIso();
    const next: typeof errors = {};
    if (!place) next.place = labels.errPlace;
    if (!from || from < today) next.from = labels.errPickup;
    if (!to || (from && to <= from)) next.to = labels.errDropoff;
    else if (from && (Date.parse(to) - Date.parse(from)) / 86_400_000 < minDays) next.to = labels.errMinDays;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = next.place ? "place" : next.from ? "from" : "to";
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    router.push(`${action}?${new URLSearchParams({ place, from, to, src: page }).toString()}`);
  }

  const err = (k: keyof typeof errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="field-error">
        <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0" />
        {errors[k]}
      </p>
    ) : null;

  return (
    <form action={action} method="get" noValidate onSubmit={submit} className="card p-4 sm:p-5" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="sr-only">
        {labels.title}
      </h2>
      <input type="hidden" name="src" value={page} />
      <div className="grid grid-cols-2 gap-x-3 gap-y-4">
        <div className="col-span-2">
          <label htmlFor={`${id}-place`} className="field-label">
            {labels.place}
          </label>
          <select
            id={`${id}-place`}
            name="place"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            aria-invalid={!!errors.place}
            aria-describedby={errors.place ? `${id}-place-err` : undefined}
            className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22><path fill=%22%2312303a%22 d=%22M7 10l5 5 5-5z%22/></svg>')] bg-[length:1.5rem] bg-[right_0.75rem_center] bg-no-repeat pr-10"
          >
            <option value="">{labels.choose}</option>
            {places.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          {err("place")}
        </div>
        <div>
          <label htmlFor={`${id}-from`} className="field-label">
            {labels.pickup}
          </label>
          <input
            id={`${id}-from`}
            name="from"
            type="date"
            min={min}
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            aria-invalid={!!errors.from}
            aria-describedby={errors.from ? `${id}-from-err` : undefined}
            className="field"
          />
          {err("from")}
        </div>
        <div>
          <label htmlFor={`${id}-to`} className="field-label">
            {labels.dropoff}
          </label>
          <input
            id={`${id}-to`}
            name="to"
            type="date"
            min={from || min}
            value={to}
            onChange={(e) => setTo(e.target.value)}
            aria-invalid={!!errors.to}
            aria-describedby={errors.to ? `${id}-to-err` : undefined}
            className="field"
          />
          {err("to")}
        </div>
      </div>
      <button type="submit" className="btn-book mt-5 w-full cursor-pointer">
        {labels.submit}
        <Icon name="arrow" className="h-5 w-5" />
      </button>
    </form>
  );
}
