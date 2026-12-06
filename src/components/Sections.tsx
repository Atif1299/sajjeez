"use client";

import Image from "next/image";
import Link from "next/link";
import {
  DEALS,
  RICE_SAJJI,
  CHICK_FRIES_SAJJI,
  SAJJI_PRICE_ROWS,
  DEALS_CLASSIC_NOTE,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  FRIES,
  SIDES,
  DRINKS,
  SPARKLING_DRINKS,
  GALLERY,
  PHONE_TEL,
  PHONE_SECONDARY,
  WHATSAPP_PLACE,
  MAPS_URL,
  MAPS_EMBED_URL,
  ADDRESS_LINES,
  ADDRESS_ONE_LINE,
  HOURS_SHORT,
} from "@/lib/menu";
import { FamilyFeastCard, MenuCard } from "@/components/MenuCard";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/menu";

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  id,
  icon,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  id?: string;
  icon?: string;
}) {
  return (
    <div
      id={id}
      className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end"
    >
      <div className="flex items-center gap-3.5">
        {icon && (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFDD00] font-display text-2xl font-black text-[#120E0A] shadow-md">
            {icon}
          </div>
        )}
        <div>
          {eyebrow && (
            <p className="mb-0.5 inline-flex items-center gap-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#ED1B1F]">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-3xl font-black tracking-tight text-[#120E0A] md:text-5xl">
            {title}
          </h2>
        </div>
      </div>
      {subtitle && (
        <p className="max-w-md text-xs font-medium text-[#2A1D0D]/70 md:text-sm">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function DealsSection() {
  const [featured, ...rest] = DEALS;
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16 md:px-6">
      <div className="mb-2">
        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#ED1B1F]/10 px-3.5 py-1 font-display text-xs font-extrabold uppercase tracking-wider text-[#ED1B1F]">
          Sides & Deals
        </span>
      </div>
      <SectionHeader
        id="deals"
        title="Value Deals"
        subtitle="Classic chicken sajji combos — great for sharing."
      />
      <div className="mb-6 rounded-2xl border border-amber-200/70 bg-amber-50/80 px-4 py-3 text-xs font-medium text-[#2A1D0D]/80 sm:text-sm">
        {DEALS_CLASSIC_NOTE}
      </div>
      <div className="mb-8">
        <FamilyFeastCard item={featured} />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-7 lg:grid-cols-3">
        {rest.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

function FlavorPriceStrip() {
  return (
    <div className="mb-10 space-y-6">
      <div className="rounded-3xl border border-[#ED1B1F]/20 bg-white p-5 shadow-sm sm:p-6">
        <p className="mb-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#ED1B1F]">
          Choose Your Flavor
        </p>
        <h3 className="mb-3 font-display text-xl font-black text-[#120E0A] sm:text-2xl">
          Peri-Peri · Chipotle · Smokey BBQ · Lemon & Herb · Honey Mustard
        </h3>
        <p className="mb-4 text-xs text-[#2A1D0D]/70">
          Flavored sajji prices (when you pick a flavor in the cart):
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[360px] text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-[10px] font-extrabold uppercase tracking-wider text-[#ED1B1F]">
                <th className="py-2 pr-4">Portion</th>
                <th className="py-2 pr-4">Rice Sajji</th>
                <th className="py-2">Chick & Fries</th>
              </tr>
            </thead>
            <tbody>
              {SAJJI_PRICE_ROWS.map((row) => (
                <tr key={`flavored-${row.label}`} className="border-b border-gray-50">
                  <td className="py-2.5 pr-4 font-semibold">{row.label}</td>
                  <td className="py-2.5 pr-4 font-bold text-[#120E0A]">
                    {formatPrice(row.riceFlavored)}
                  </td>
                  <td className="py-2.5 font-bold text-[#120E0A]">
                    {formatPrice(row.chickFriesFlavored)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-3xl border border-amber-200/70 bg-amber-50/50 p-5 shadow-sm sm:p-6">
        <p className="mb-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#C79A5D]">
          Classic
        </p>
        <h3 className="mb-3 font-display text-xl font-black text-[#120E0A] sm:text-2xl">
          No flavor — package prices on each card below
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[360px] text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-amber-200/50 text-[10px] font-extrabold uppercase tracking-wider text-[#C79A5D]">
                <th className="py-2 pr-4">Portion</th>
                <th className="py-2 pr-4">Rice Sajji</th>
                <th className="py-2">Chick & Fries</th>
              </tr>
            </thead>
            <tbody>
              {SAJJI_PRICE_ROWS.map((row) => (
                <tr key={`classic-${row.label}`} className="border-b border-amber-100/50">
                  <td className="py-2.5 pr-4 font-semibold">{row.label}</td>
                  <td className="py-2.5 pr-4 font-bold text-[#120E0A]">
                    {formatPrice(row.riceClassic)}
                  </td>
                  <td className="py-2.5 font-bold text-[#120E0A]">
                    {formatPrice(row.chickFriesClassic)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function SajjiSection() {
  return (
    <section
      id="menu"
      className="bg-gradient-to-b from-amber-50/80 to-[#FFFBF5] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeader
          icon="🍗"
          eyebrow="Slow-Roasted Rotisserie"
          title="Chicken Sajji"
          subtitle="Classic rice sajji or chick & fries — choose your flavor when ordering."
        />
        <FlavorPriceStrip />
        <div className="mb-10">
          <h3 className="mb-4 font-display text-2xl font-black text-[#120E0A] sm:text-3xl">
            Rice Sajji
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-7 lg:grid-cols-2">
            {RICE_SAJJI.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-display text-2xl font-black text-[#120E0A] sm:text-3xl">
            Chick & Fries
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-7 lg:grid-cols-2">
            {CHICK_FRIES_SAJJI.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FriesSection() {
  return (
    <section id="fries" className="mx-auto max-w-7xl px-4 py-14 sm:py-16 md:px-6">
      <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-2xl text-[#ED1B1F] shadow-sm">
              🍟
            </div>
            <div>
              <span className="block font-display text-[10px] font-extrabold uppercase tracking-wider text-[#ED1B1F]">
                Golden & Spiced
              </span>
              <h3 className="font-display text-2xl font-black text-[#120E0A] sm:text-3xl">
                Crispy Fries
              </h3>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-5">
          {FRIES.map((item) => (
            <MenuCard key={item.id} item={item} compact />
          ))}
        </div>
      </div>
    </section>
  );
}

export function SidesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8 flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-2xl text-[#ED1B1F] shadow-sm">
            🥗
          </div>
          <div>
            <span className="block font-display text-[10px] font-extrabold uppercase tracking-wider text-[#ED1B1F]">
              Sides & Dips
            </span>
            <h3 className="font-display text-2xl font-black text-[#120E0A] sm:text-3xl">
              Sides
            </h3>
          </div>
        </div>
        <div className="space-y-3">
          {SIDES.map((item) => (
            <SideRow key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SideRow({
  item,
}: {
  item: (typeof SIDES)[0];
}) {
  const { addItem } = useCart();
  return (
    <div className="group flex flex-col justify-between gap-3 rounded-2xl border border-amber-100/70 bg-[#FFFBF5] p-3.5 transition-all duration-300 hover:border-amber-200 hover:bg-[#FFF8EE] sm:flex-row sm:items-center sm:gap-4 sm:p-4">
      <div className="flex items-center gap-3.5">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-amber-200/50 bg-amber-100/50 sm:h-20 sm:w-20">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="80px"
          />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h5 className="font-display text-base font-black text-[#120E0A]">
              {item.name}
            </h5>
            {item.badge && (
              <span className="rounded-full bg-[#ED1B1F] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                {item.badge}
              </span>
            )}
          </div>
          <p className="line-clamp-2 text-xs font-medium text-[#2A1D0D]/70">
            {item.description}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-amber-200/30 pt-2 sm:justify-end sm:border-0 sm:pt-0">
        <span className="font-display text-lg font-black text-[#ED1B1F]">
          {formatPrice(item.price)}
        </span>
        <button
          type="button"
          onClick={() =>
            addItem({
              itemId: item.id,
              name: item.name,
              price: item.price,
              qty: 1,
              image: item.image,
            })
          }
          className="flex cursor-pointer items-center gap-1 rounded-full bg-[#FFDD00] px-3.5 py-2 font-display text-xs font-bold text-[#120E0A] shadow-sm transition-all hover:bg-[#ffe455] active:scale-95"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export function DrinksSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="rounded-3xl border border-gray-100/80 bg-white p-6 shadow-sm md:p-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-2xl text-[#ED1B1F] shadow-sm">
              🥤
            </div>
            <div>
              <span className="mb-0.5 inline-flex items-center gap-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#ED1B1F]">
                Ice Cold Beverages
              </span>
              <h3 className="font-display text-2xl font-black text-[#120E0A] md:text-3xl">
                Drinks
              </h3>
            </div>
          </div>
          <p className="max-w-xs text-xs font-medium text-[#2A1D0D]/70">
            Sparkling drinks, cold drinks, mineral water & disposable glasses.
          </p>
        </div>

        <div className="mb-8">
          <h4 className="mb-4 font-display text-lg font-black text-[#120E0A]">
            Sparkling Drinks — Rs. 250
          </h4>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
            {SPARKLING_DRINKS.map((item) => (
              <MenuCard key={item.id} item={item} compact />
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-display text-lg font-black text-[#120E0A]">
            Cold Drinks & Water
          </h4>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-5 lg:grid-cols-6">
            {DRINKS.map((item) => (
              <MenuCard key={item.id} item={item} compact />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  return (
    <section id="gallery" className="bg-[#120E0A] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-black text-white md:text-5xl">
            Gallery
          </h2>
          <p className="mt-2 text-sm text-white/70">
            Handpicked moments. Full of flavor.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {GALLERY.map((g) => (
            <div
              key={g.alt}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <p className="absolute bottom-3 left-3 right-3 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">
                {g.alt}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AppSection() {
  return (
    <section id="app" className="mx-auto max-w-7xl px-4 py-14 sm:py-16 md:px-6">
      <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-gradient-to-br from-[#ED1B1F] via-[#c41216] to-[#7A2314] p-8 text-white shadow-xl lg:grid-cols-2 lg:p-12">
        <div>
          <h2 className="font-display text-3xl font-black sm:text-4xl">
            Get the App
          </h2>
          <p className="mt-3 text-white/90">
            Faster ordering. Exclusive deals. Right at your fingertips.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#app"
              className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-3 text-sm font-semibold shadow-lg"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <span className="text-xs leading-tight">
                Download on the
                <br />
                <span className="text-base">App Store</span>
              </span>
            </a>
            <a
              href="#app"
              className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-3 text-sm font-semibold shadow-lg"
            >
              <span className="text-xs leading-tight">
                GET IT ON
                <br />
                <span className="text-base">Google Play</span>
              </span>
            </a>
          </div>
        </div>
        <div className="relative mx-auto flex w-full max-w-md justify-center">
          {/* Phone frame mockup using real menu photography */}
          <div className="relative aspect-[9/16] w-[min(100%,220px)] overflow-hidden rounded-[2rem] border-4 border-[#120E0A] bg-[#120E0A] shadow-2xl sm:w-[260px]">
            <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black/80" />
            <Image
              src="/assets/app_mockup.png"
              alt="Sajjeez Mobile App UI"
              fill
              className="object-cover"
              sizes="260px"
              priority={false}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
              <p className="font-display text-sm font-black text-[#FFDD00]">
                Sajjeez
              </p>
              <p className="text-xs text-white/90">Order sajji in seconds</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhySection() {
  const cards = [
    {
      title: "Authentic Recipe",
      body: "Marinated in a secret blend of Arabic spices, slow-roasted over open flame the traditional way.",
    },
    {
      title: "Always Fresh",
      body: "Every chicken is prepared fresh daily — never frozen, never reheated. You taste the difference.",
    },
    {
      title: "Garhi Shahu's Pride",
      body: "Born and raised in the heart of Garhi Shahu, Lahore. Our community's favorite sajji spot.",
    },
  ];

  return (
    <section id="why" className="bg-amber-50/60 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-3">
            <Image
              src="/sajjeez_logo.png"
              alt="Sajjeez Official Logo"
              width={56}
              height={56}
              className="h-14 w-14 object-contain"
            />
            <div>
              <div className="font-display text-xl font-black text-[#120E0A]">
                Sajjeez
              </div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#ED1B1F]">
                Arabic Sajji
              </div>
            </div>
          </div>
          <p className="font-display text-[10px] font-extrabold uppercase tracking-widest text-[#ED1B1F]">
            Our Story
          </p>
          <h2 className="font-display text-3xl font-black text-[#120E0A] md:text-5xl">
            Why Sajjeez
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.title}
              className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <h3 className="font-display text-xl font-black text-[#120E0A]">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2A1D0D]/70">
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationSection() {
  return (
    <section id="location" className="mx-auto max-w-7xl px-4 py-14 sm:py-16 md:px-6">
      <div className="grid overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-md lg:grid-cols-2">
        <div className="p-8 sm:p-10">
          <h3 className="font-display text-2xl font-black text-[#120E0A]">
            Location & Hours
          </h3>
          <div className="mt-4 space-y-1 text-[#2A1D0D]/80">
            {ADDRESS_LINES.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <p className="mt-4">
            <span className="text-sm font-semibold text-[#2A1D0D]/50">
              Open Daily
            </span>
            <br />
            <span className="font-display text-2xl font-black text-[#ED1B1F]">
              {HOURS_SHORT}
            </span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="rounded-full bg-[#FFDD00] px-5 py-3 font-display text-sm font-black text-[#120E0A] shadow-sm hover:bg-[#ffe455]"
            >
              Call Now
            </a>
            <a
              href={WHATSAPP_PLACE}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#ED1B1F] px-5 py-3 font-display text-sm font-extrabold text-white hover:bg-[#BA0004]"
            >
              Order on WhatsApp
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#120E0A]/15 px-5 py-3 font-display text-sm font-bold text-[#120E0A] hover:border-[#ED1B1F]"
            >
              Get Directions
            </a>
          </div>
        </div>
        <div className="relative min-h-[280px] bg-[#f0ebe3] lg:min-h-full">
          <iframe
            title="Sajjeez location map — Garhi Shahu, Lahore"
            src={MAPS_EMBED_URL}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden rounded-t-[2.5rem] border-t border-white/10 bg-[#14100C] pt-14 pb-24 text-white md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/sajjeez_logo.png"
              alt="Sajjeez Official Logo"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <div>
              <div className="font-display text-xl font-black">Sajjeez</div>
              <div className="text-xs text-white/60">Authentic, Arabic Sajji</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Authentic Arabic Chicken Sajji with bold flavors, served hot and
            fresh in Lahore.
          </p>
          <div className="mt-4 flex gap-3 text-sm">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFDD00]"
            >
              Facebook
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFDD00]"
            >
              Instagram
            </a>
            <a
              href="https://wa.me/923153846388"
              className="hover:text-[#FFDD00]"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          <h5 className="mb-3 font-display font-black uppercase tracking-wide text-[#FFDD00]">
            Quick Links
          </h5>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <a href="#home" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#deals" className="hover:text-white">
                Deals
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-white">
                Gallery
              </a>
            </li>
            <li>
              <a href="#location" className="hover:text-white">
                Location
              </a>
            </li>
            <li>
              <Link href="/admin" className="hover:text-white">
                Owner Portal Dashboard
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="mb-3 font-display font-black uppercase tracking-wide text-[#FFDD00]">
            Contact Us
          </h5>
          <p className="text-sm text-white/80">
            {PHONE_SECONDARY} / 0315-384-6388
          </p>
          <p className="mt-2 text-sm text-white/70">{ADDRESS_ONE_LINE}</p>
          <p className="mt-2 text-sm font-bold text-[#FFDD00]">
            Open Daily {HOURS_SHORT}
          </p>
        </div>

        <div className="relative hidden min-h-[140px] overflow-hidden rounded-2xl lg:block">
          <Image
            src="/assets/footer_mosque.jpg"
            alt="Lahore Heritage Minarets"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 px-4 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Sajjeez. All rights reserved. •{" "}
        <Link href="/admin" className="hover:text-white">
          Owner Portal
        </Link>
        <span className="mx-2">•</span>
        Made with love in Lahore
      </div>
    </footer>
  );
}

export function MobileStickyBar() {
  const { count, total, setCartOpen } = useCart();

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white/95 p-3 shadow-2xl backdrop-blur-md md:hidden">
      {count > 0 ? (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="flex w-full items-center justify-between rounded-full bg-[#ED1B1F] px-5 py-3.5 font-display text-sm font-black text-white shadow-md"
        >
          <span>
            View Cart ({count})
          </span>
          <span>{formatPrice(total)}</span>
        </button>
      ) : (
        <div className="flex gap-2">
          <a
            href={`tel:${PHONE_TEL}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#ED1B1F] bg-white py-3.5 text-sm font-bold text-[#ED1B1F]"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.4 21 3 13.6 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.58a1 1 0 01-.25 1.02l-2.2 2.19z" />
            </svg>
            Call
          </a>
          <a
            href={WHATSAPP_PLACE}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-[#ED1B1F] py-3.5 text-sm font-bold text-white shadow-md"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 2H4a2 2 0 00-2 2v18l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2z" />
            </svg>
            Quick WhatsApp Order
          </a>
        </div>
      )}
    </div>
  );
}
