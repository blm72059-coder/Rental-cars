"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

type Props = { items: { href: string; label: string }[]; labels: { menu: string; close: string; nav: string } };

export function MobileMenu({ items, labels }: Props) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3 font-bold text-ink hover:bg-shell"
      >
        <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        <span className="sr-only sm:not-sr-only">{open ? labels.close : labels.menu}</span>
      </button>
      <nav
        id="mobile-menu"
        aria-label={labels.nav}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-ink/10 bg-shell shadow-soft"
      >
        <ul className="mx-auto max-w-6xl px-4 py-2">
          {items.map((i) => (
            <li key={i.href}>
              <Link
                href={i.href}
                onClick={() => setOpen(false)}
                className="block border-b border-ink/10 py-3.5 text-lg font-bold text-ink no-underline last:border-0"
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
