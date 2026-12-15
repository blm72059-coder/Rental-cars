"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  captureAttributionFromUrl,
  persistAttribution,
  readConsent,
  track,
  writeConsent,
  type ConsentState,
} from "@/lib/track";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    __gtmLoaded?: boolean;
  }
}

function grant() {
  window.gtag?.("consent", "update", {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
  });
}

/** Google Tag Manager is only loaded after the visitor clicks Accept. */
function loadGtm() {
  if (!GTM_ID || window.__gtmLoaded) return;
  window.__gtmLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`;
  document.head.appendChild(s);
}

type Labels = { title: string; text: string; accept: string; reject: string; more: string };

export function Consent({ labels, cookiesHref }: { labels: Labels; cookiesHref: string }) {
  const [state, setState] = useState<ConsentState | "loading">("loading");

  useEffect(() => {
    const current = readConsent();
    setState(current);
    captureAttributionFromUrl();
    if (current === "granted") {
      grant();
      loadGtm();
    }
    const reopen = () => setState(null);
    window.addEventListener("open-consent", reopen);

    // click_whatsapp and click_phone, for any link marked with data-track
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      const page = el.closest<HTMLElement>("[data-page]")?.dataset.page;
      const car = el.dataset.car;
      if (el.dataset.track === "whatsapp") track("click_whatsapp", { page, car });
      if (el.dataset.track === "phone") track("click_phone", { page, car });
    };
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("open-consent", reopen);
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (state !== null) return null;

  const choose = (v: "granted" | "denied") => {
    writeConsent(v);
    if (v === "granted") {
      persistAttribution();
      grant();
      loadGtm();
    }
    setState(v);
  };

  return (
    <section
      aria-label={labels.title}
      className="fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-xl rounded-2xl border border-ink/15 bg-shell px-4 py-3 shadow-soft md:bottom-5 md:p-5"
    >
      <h2 className="sr-only">{labels.title}</h2>
      <p className="text-[1rem] leading-snug">
        {labels.text} <Link href={cookiesHref}>{labels.more}</Link>
      </p>
      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
        <button type="button" onClick={() => choose("denied")} className="btn-quiet !min-h-11 w-full cursor-pointer">
          {labels.reject}
        </button>
        <button type="button" onClick={() => choose("granted")} className="btn-quiet !min-h-11 w-full cursor-pointer">
          {labels.accept}
        </button>
      </div>
    </section>
  );
}

/** Inline script for <head>: Consent Mode v2, everything denied by default. */
export const consentDefaultScript = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
`;
