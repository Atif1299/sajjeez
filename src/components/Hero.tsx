"use client";

import Image from "next/image";
import { HERO_IMAGE, PHONE_TEL, WHATSAPP_ORDER } from "@/lib/menu";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[540px] items-center overflow-hidden rounded-b-[2.5rem] bg-[#120E0A] shadow-2xl md:min-h-[620px] md:rounded-b-[3.5rem]"
    >
      <Image
        src={HERO_IMAGE}
        alt="Sajjeez Authentic Rotisserie Chicken Sajji Platter"
        fill
        className="scale-105 object-cover opacity-85 transition-transform duration-1000"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 w-full bg-gradient-to-r from-[#120E0A] via-[#120E0A]/90 to-transparent md:w-3/4" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120E0A] via-transparent to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-12 md:px-8 md:py-24">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FFDD00]/40 bg-[#FFDD00]/20 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-widest text-[#FFDD00] backdrop-blur-md md:text-sm">
          <span aria-hidden>🔥</span>
          Choose Your Flavor — Classic or Peri-Peri, Chipotle & More
        </div>

        <h1 className="mb-4 font-display text-4xl font-black leading-[1.05] tracking-tight text-white drop-shadow-md sm:text-5xl md:text-6xl lg:text-7xl">
          Garhi Shahu&apos;s
          <br />
          <span className="text-[#FFDD00]">#1 Rotisserie Sajji</span>
        </h1>

        <p className="mb-8 max-w-xl text-sm font-medium leading-relaxed text-white/90 sm:text-base md:text-lg">
          Slow-roasted whole chicken sajji marinated in traditional Arabic spices,
          served piping hot over spiced basmati rice or loaded crispy fries.
        </p>

        <div className="mb-8 grid max-w-md grid-cols-2 gap-2.5 sm:grid-cols-3">
          {[
            { label: "Fresh Off Flame", icon: "🔥" },
            { label: "Fast 30-min Delivery", icon: "⚡" },
            { label: "100% Halal Fresh", icon: "✓" },
          ].map((item, i) => (
            <div
              key={item.label}
              className={`flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 p-2.5 text-white backdrop-blur-md ${i === 2 ? "col-span-2 sm:col-span-1" : ""
                }`}
            >
              <span className="shrink-0 text-[#FFDD00]">{item.icon}</span>
              <span className="text-xs font-semibold leading-tight">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={WHATSAPP_ORDER}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full bg-[#FFDD00] py-2 pl-6 pr-2 font-display text-sm font-extrabold text-[#120E0A] shadow-xl transition-all hover:bg-[#ffe455] active:scale-[0.98] md:text-base"
          >
            Order on WhatsApp
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#120E0A]/10 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              →
            </span>
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            className="flex items-center gap-2 rounded-full border-2 border-white/80 px-6 py-3.5 font-display text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-[#120E0A] md:text-base"
          >
            Call Helpline
          </a>
        </div>
      </div>
    </section>
  );
}
