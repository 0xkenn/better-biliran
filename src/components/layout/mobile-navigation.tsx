"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";

import type { MobileNavigationProps } from "@/components/layout/types";

export function MobileNavigation({
  links,
  openLabel,
  closeLabel,
  navigationLabel,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  function closeOnEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      document.getElementById("mobile-menu-toggle")?.focus();
    }
  }

  return (
    <nav aria-label={navigationLabel} className="xl:hidden">
      <button
        id="mobile-menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen(!open)}
        onKeyDown={closeOnEscape}
        className="flex size-12 items-center justify-center rounded-lg border border-slate-200 text-brand-blue hover:bg-slate-50"
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <div
        id="mobile-navigation"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y border-slate-200 bg-white p-4 shadow-lg"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            onKeyDown={closeOnEscape}
            className="block rounded-lg px-4 py-3 font-medium text-brand-blue hover:bg-blue-50"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
