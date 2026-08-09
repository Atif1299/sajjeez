"use client";

import Image from "next/image";
import { HERO_IMAGE, PHONE_TEL, WHATSAPP_ORDER } from "@/lib/menu";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="Sajjeez Authentic Rotisserie Chicken Sajji Platter"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--near-black)]/90 via-[var(--near-black)]/70 to-[var(--near-black)]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--near-black)]/80 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-20 sm:py-28">
        <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand-yellow)] sm:text-base">
          Authentic, Arabic Rotisserie Sajji
        </p>
        <h1 className="font-display max-w-3xl text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Garhi Shahu&apos;s{" "}
          <span className="text-[var(--brand-yellow)]">#1 Rotisserie Sajji</span>
        </h1>
        <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">
          Slow-roasted whole chicken sajji marinated in traditional Arabic spices,
          served piping hot over spiced basmati rice or loaded crispy fries.
        </p>

        <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-white">
          {[
            "Fresh Off Flame",
            "Fast 30-min Delivery",
            "100% Halal Fresh",
          ].map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 backdrop-blur-sm"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={WHATSAPP_ORDER}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-green-700"
          >
            Order on WhatsApp
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-yellow)] px-6 py-3.5 text-sm font-bold text-[var(--near-black)] shadow-lg transition hover:brightness-105"
          >
            Call Helpline
          </a>
        </div>
      </div>
    </section>
  );
}
