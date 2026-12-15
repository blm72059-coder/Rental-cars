"use client";

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-consent"))}
      className="cursor-pointer text-left underline underline-offset-3"
    >
      {label}
    </button>
  );
}
