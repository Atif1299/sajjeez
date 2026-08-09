"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_ORDER,
  HOURS,
} from "@/lib/menu";
import { useCart } from "@/context/CartContext";

const NAV = [
  { href: "#menu", label: "Menu" },
  { href: "#deals", label: "Deals" },
  { href: "#fries", label: "Fries & Sides" },
  { href: "#why", label: "Why Sajjeez" },
  { href: "#location", label: "Location" },
];

export function TopBar() {
  return (
    <div className="bg-[var(--deep-red-strip)] text-white text-xs sm:text-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <span className="inline-flex items-center gap-1 rounded bg-[var(--brand-yellow)] px-2 py-0.5 font-bold text-[var(--near-black)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-600" />
            OPEN NOW
          </span>
          <span className="font-medium">Garhi Shahu, Lahore</span>
          <span className="hidden text-white/90 sm:inline">
            <strong>{HOURS}</strong> • FREE Delivery over Rs. 2,000 in Garhi
            Shahu!
          </span>
        </div>
        <a
          href={`tel:${PHONE_TEL}`}
          className="font-semibold tracking-wide hover:text-[var(--brand-yellow)]"
        >
          {PHONE_DISPLAY}
        </a>
      </div>
    </div>
  );
}

export function Header() {
  const { count, setCartOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[var(--cream)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="#home" className="flex items-center gap-2 shrink-0">
          <Image
            src="/sajjeez_logo.png"
            alt="Sajjeez Official Logo"
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
            priority
          />
          <div className="leading-tight">
            <div className="font-display text-xl font-bold tracking-tight text-[var(--charcoal)] sm:text-2xl">
              Sajjeez
            </div>
            <div className="text-[10px] font-medium uppercase tracking-wider text-[var(--brand-red)] sm:text-xs">
              Authentic, Arabic Sajji
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-semibold text-[var(--charcoal)]/80 transition hover:text-[var(--brand-red)]"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${PHONE_TEL}`}
            className="hidden rounded-full border border-[var(--charcoal)]/15 px-4 py-2 text-sm font-semibold sm:inline-flex"
          >
            Call
          </a>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative rounded-full bg-[var(--brand-red)] px-4 py-2 text-sm font-bold text-white shadow-md transition hover:bg-[var(--deep-red-hover)]"
          >
            Order
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand-yellow)] px-1 text-[10px] font-bold text-[var(--near-black)]">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="inline-flex rounded-lg p-2 lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-black/5 bg-[var(--cream)] px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold hover:bg-black/5"
              >
                {n.label}
              </a>
            ))}
            <a
              href={WHATSAPP_ORDER}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-600 px-3 py-2 text-center text-sm font-bold text-white"
            >
              WhatsApp Order
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
