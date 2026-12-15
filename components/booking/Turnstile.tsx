"use client";

import { useEffect } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/**
 * Optional Cloudflare Turnstile check (free). Only shown when
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY are set.
 */
export function Turnstile() {
  useEffect(() => {
    if (!SITE_KEY || document.getElementById("cf-turnstile-script")) return;
    const s = document.createElement("script");
    s.id = "cf-turnstile-script";
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    s.async = true;
    s.defer = true;
    document.head.appendChild(s);
  }, []);
  if (!SITE_KEY) return null;
  return <div className="cf-turnstile" data-sitekey={SITE_KEY} data-theme="light" />;
}
