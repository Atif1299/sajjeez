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
import { GooglePlayButton } from "@/components/Sections";

const NAV = [
  { href: "#menu", label: "Menu" },
  { href: "#deals", label: "Deals" },
  { href: "#fries", label: "Fries & Sides" },
  { href: "#app", label: "Get the App" },
  { href: "#location", label: "Location" },
];

export function TopBar() {
  return (
    <div className="relative z-50 flex items-center justify-between gap-4 overflow-hidden border-b border-[#ED1B1F]/30 bg-[#120E0A] px-4 py-2 text-xs font-bold text-[#FFDD00]">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ED1B1F] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ED1B1F]" />
          </span>
          <span className="rounded-sm bg-[#ED1B1F] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-white">
            OPEN NOW
          </span>
          <span className="hidden border-l border-white/20 pl-2 text-xs font-medium text-white/80 sm:inline">
            Garhi Shahu, Lahore
          </span>
        </div>

        <div className="flex flex-1 items-center justify-center gap-1 truncate text-center text-xs font-medium text-[#FFDD00]">
          <span aria-hidden>🔥</span>
          <span className="truncate">
            {HOURS} •{" "}
            <span className="text-[#FFDD00]">
              FREE Delivery over Rs. 2,000 in Garhi Shahu!
            </span>
          </span>
        </div>

        <a
          href={`tel:${PHONE_TEL}`}
          className="group hidden shrink-0 items-center gap-1.5 text-xs font-bold text-white transition-colors hover:text-[#FFDD00] md:flex"
        >
          <svg
            className="h-3.5 w-3.5 text-[#ED1B1F] transition-transform group-hover:scale-110"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.4 21 3 13.6 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.58a1 1 0 01-.25 1.02l-2.2 2.19z" />
          </svg>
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
    <header className="sticky top-0 inset-x-0 z-40 bg-[#FFDD00] transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 md:px-6">
        <Link href="#home" className="group flex shrink-0 items-center gap-2.5">
          <div className="relative h-10 w-10 transition-transform group-hover:scale-105 md:h-12 md:w-12">
            <Image
              src="/sajjeez_logo.png"
              alt="Sajjeez Official Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div>
            <span className="block font-display text-2xl font-black leading-none tracking-tight text-[#120E0A] md:text-3xl">
              Sajjeez
            </span>
            <span className="-mt-0.5 block text-[10px] font-extrabold uppercase tracking-widest text-[#7A2314]">
              Authentic, Arabic Sajji
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 font-display text-sm font-bold text-[#120E0A] lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="relative cursor-pointer py-1 transition-colors hover:text-[#ED1B1F]"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${PHONE_TEL}`}
            className="hidden items-center gap-1.5 rounded-full border border-[#ED1B1F]/30 bg-white px-4 py-2 font-display text-xs font-bold text-[#ED1B1F] shadow-sm transition-all hover:bg-[#ED1B1F] hover:text-white sm:flex"
          >
            Call
          </a>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex cursor-pointer items-center gap-2 rounded-full bg-[#ED1B1F] px-4 py-2 font-display text-xs font-bold text-white shadow-md transition-all hover:bg-[#BA0004] active:scale-95 md:px-5 md:py-2.5 md:text-sm"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M6 6h15l-1.5 9h-12z" />
              <circle cx="9" cy="20" r="1" fill="currentColor" />
              <circle cx="18" cy="20" r="1" fill="currentColor" />
              <path d="M6 6L5 3H2" />
            </svg>
            Order
            {count > 0 && (
              <span className="absolute -right-1 -top-2 animate-bounce rounded-full bg-[#FFDD00] px-2 py-0.5 text-xs font-black text-[#120E0A] shadow-sm">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="cursor-pointer rounded-xl p-2 text-[#120E0A] transition-colors hover:bg-black/5 focus:outline-none active:bg-black/10 lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5">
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
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed inset-x-0 top-[66px] z-50 max-h-[calc(100vh-66px)] overflow-y-auto border-b-4 border-[#ED1B1F] bg-[#FFDD00] shadow-2xl lg:hidden">
            <div className="flex flex-col gap-2 p-6 font-display text-base font-extrabold text-[#120E0A]">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex cursor-pointer items-center justify-between rounded-xl border-b border-[#120E0A]/10 px-3 py-3 text-left transition-colors active:bg-black/5"
                >
                  {n.label}
                  <span>→</span>
                </a>
              ))}
              <div className="mt-4 flex gap-3">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#ED1B1F] bg-white py-3 text-center text-sm font-bold text-[#ED1B1F] transition-transform active:scale-95"
                >
                  Call
                </a>
                <a
                  href={WHATSAPP_ORDER}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#ED1B1F] py-3 text-center text-sm font-bold text-white shadow-md transition-transform active:scale-95"
                >
                  WhatsApp
                </a>
              </div>
              <GooglePlayButton className="mt-3 justify-center" />
            </div>
          </div>
        </>
      )}
    </header>
  );
}
