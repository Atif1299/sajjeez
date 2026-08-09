"use client";

import Image from "next/image";
import Link from "next/link";
import {
  DEALS,
  SAJJI,
  FRIES,
  SIDES,
  DRINKS,
  GALLERY,
  PHONE_TEL,
  PHONE_SECONDARY,
  WHATSAPP_PLACE,
  MAPS_URL,
  ADDRESS_LINES,
  ADDRESS_ONE_LINE,
  HOURS_SHORT,
} from "@/lib/menu";
import { FamilyFeastCard, MenuCard } from "@/components/MenuCard";

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  id,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  id?: string;
}) {
  return (
    <div id={id} className="mb-8 text-center sm:mb-10">
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-red)] sm:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-extrabold text-[var(--charcoal)] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-[var(--charcoal)]/70">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function DealsSection() {
  const [featured, ...rest] = DEALS;
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <div className="mb-2 text-center">
        <span className="inline-block rounded-full bg-[var(--brand-yellow)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--near-black)]">
          Limited Time Savers
        </span>
      </div>
      <SectionHeader
        id="deals"
        title="Value Deals Spotlight"
        subtitle="Save big with our discounted rotisserie chicken sajji deal combos—loaded with crispy fries, 1.5L soft drinks & dips."
      />
      <div className="mb-8">
        <FamilyFeastCard item={featured} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((item) => (
          <MenuCard key={item.id} item={item} compact />
        ))}
      </div>
    </section>
  );
}

export function SajjiSection() {
  return (
    <section
      id="menu"
      className="bg-gradient-to-b from-[#fff5e8] to-[var(--cream)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-2 text-center text-3xl">🍗</div>
        <SectionHeader
          eyebrow="Slow-Roasted Rotisserie"
          title="Chicken Sajji"
          subtitle="Authentic Arabic rotisserie whole & quarter chicken served over spiced basmati rice or crispy fries."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {SAJJI.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FriesSection() {
  return (
    <section id="fries" className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <div className="mb-2 text-center text-3xl">🍟</div>
      <SectionHeader eyebrow="Golden & Spiced" title="Crispy Fries" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FRIES.map((item) => (
          <MenuCard key={item.id} item={item} compact />
        ))}
      </div>
    </section>
  );
}

export function SidesSection() {
  return (
    <section className="bg-[#fff8f0] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-2 text-center text-3xl">🥗</div>
        <SectionHeader eyebrow="Raitas & Naans" title="Sides & Dips" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SIDES.map((item) => (
            <MenuCard key={item.id} item={item} compact />
          ))}
        </div>
      </div>
    </section>
  );
}

export function DrinksSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <div className="mb-2 text-center text-3xl">🥤</div>
      <SectionHeader
        eyebrow="Ice Cold Beverages"
        title="Chilled Beverages"
        subtitle="Pair your Sajji with ice-cold Pepsi, 7Up, Mirinda, or pure mineral water."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DRINKS.map((item) => (
          <MenuCard key={item.id} item={item} compact />
        ))}
      </div>
    </section>
  );
}

export function GallerySection() {
  return (
    <section id="gallery" className="bg-[var(--near-black)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            Gallery
          </h2>
          <p className="mt-2 text-white/70">Handpicked moments. Full of flavor.</p>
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
    <section id="app" className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--brand-red)] to-[var(--deep-red-strip)] p-8 text-white lg:grid-cols-2 lg:p-12">
        <div>
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Get the App
          </h2>
          <p className="mt-3 text-white/85">
            Faster ordering. Exclusive deals. Right at your fingertips.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#app"
              className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-3 text-sm font-semibold"
            >
              <span className="text-xs leading-tight">
                Download on the
                <br />
                <span className="text-base">App Store</span>
              </span>
            </a>
            <a
              href="#app"
              className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-3 text-sm font-semibold"
            >
              <span className="text-xs leading-tight">
                GET IT ON
                <br />
                <span className="text-base">Google Play</span>
              </span>
            </a>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl shadow-2xl">
          <Image
            src="/assets/app_mockup.jpg"
            alt="Sajjeez Mobile App UI"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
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
    <section id="why" className="bg-[#fff5e8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <Image
                src="/sajjeez_logo.png"
                alt="Sajjeez Official Logo"
                width={56}
                height={56}
                className="h-14 w-14 object-contain"
              />
              <div>
                <div className="font-display text-xl font-bold">Sajjeez</div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-red)]">
                  Arabic Sajji
                </div>
              </div>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-red)]">
              Our Story
            </p>
            <h2 className="font-display mt-1 text-3xl font-extrabold sm:text-4xl">
              Why Sajjeez
            </h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
            >
              <h3 className="font-display text-xl font-bold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--charcoal)]/70">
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
    <section id="location" className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
      <div className="grid overflow-hidden rounded-3xl border border-black/5 bg-white shadow-md lg:grid-cols-2">
        <div className="p-8 sm:p-10">
          <h3 className="font-display text-2xl font-extrabold">
            Location & Hours
          </h3>
          <div className="mt-4 space-y-1 text-[var(--charcoal)]/80">
            {ADDRESS_LINES.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <p className="mt-4">
            <span className="text-sm font-semibold text-[var(--charcoal)]/50">
              Open Daily
            </span>
            <br />
            <span className="font-display text-2xl font-bold text-[var(--brand-red)]">
              {HOURS_SHORT}
            </span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="rounded-full bg-[var(--brand-red)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--deep-red-hover)]"
            >
              Call Now
            </a>
            <a
              href={WHATSAPP_PLACE}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-green-600 px-5 py-3 text-sm font-bold text-white hover:bg-green-700"
            >
              Order on WhatsApp
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-black/15 px-5 py-3 text-sm font-bold hover:border-[var(--brand-red)]"
            >
              Get Directions
            </a>
          </div>
        </div>
        <div className="relative min-h-[280px] bg-[var(--deep-red-strip)]">
          <Image
            src="/assets/footer_mosque.jpg"
            alt="Lahore Heritage Minarets"
            fill
            className="object-cover opacity-90"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[var(--near-black)] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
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
              <div className="font-display text-xl font-bold">Sajjeez</div>
              <div className="text-xs text-white/60">Authentic, Arabic Sajji</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Authentic Arabic Chicken Sajji with bold flavors, served hot and fresh
            in Lahore.
          </p>
          <div className="mt-4 flex gap-3 text-sm">
            <a href="#facebook" className="hover:text-[var(--brand-yellow)]">
              Facebook
            </a>
            <a href="#instagram" className="hover:text-[var(--brand-yellow)]">
              Instagram
            </a>
            <a
              href={`https://wa.me/923153846388`}
              className="hover:text-[var(--brand-yellow)]"
            >
              WhatsApp
            </a>
            <a href="#tiktok" className="hover:text-[var(--brand-yellow)]">
              TikTok
            </a>
          </div>
        </div>

        <div>
          <h5 className="mb-3 font-bold uppercase tracking-wide text-[var(--brand-yellow)]">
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
          <h5 className="mb-3 font-bold uppercase tracking-wide text-[var(--brand-yellow)]">
            Contact Us
          </h5>
          <p className="text-sm text-white/80">
            {PHONE_SECONDARY} / {PHONE_TEL.replace("+92", "0").replace(
              /(\d{4})(\d{3})(\d{4})/,
              "$1-$2-$3"
            )}
          </p>
          <p className="mt-2 text-sm text-white/70">{ADDRESS_ONE_LINE}</p>
          <p className="mt-2 text-sm font-semibold text-[var(--brand-yellow)]">
            Open Daily {HOURS_SHORT}
          </p>
        </div>

        <div className="relative hidden min-h-[140px] overflow-hidden rounded-2xl lg:block">
          <Image
            src="/assets/footer_mosque.jpg"
            alt="Lahore Heritage Minarets"
            fill
            className="object-cover"
          />
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Sajjeez. All rights reserved. •{" "}
        <Link href="/admin" className="hover:text-white">
          Owner Portal
        </Link>
        <span className="mx-2">•</span>
        Made with ❤️ in Lahore
      </div>
    </footer>
  );
}

export function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-black/10 bg-white shadow-lg sm:hidden">
      <a
        href={`tel:${PHONE_TEL}`}
        className="flex flex-1 items-center justify-center gap-2 py-3.5 text-sm font-bold text-[var(--charcoal)]"
      >
        Call
      </a>
      <a
        href={WHATSAPP_PLACE}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 bg-green-600 py-3.5 text-sm font-bold text-white"
      >
        Quick WhatsApp Order
      </a>
    </div>
  );
}
