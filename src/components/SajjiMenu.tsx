"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CHICK_FRIES_SAJJI,
  FLAVORS,
  FLAVOR_COLORS,
  RICE_SAJJI,
  SAJJI_PRICE_ROWS,
  formatPrice,
  getSajjiPrice,
  type MenuItem,
  type SajjiFlavor,
} from "@/lib/menu";
import { useCart } from "@/context/CartContext";

const CATEGORIES = [
  { href: "#rice-sajji", label: "Rice Sajji" },
  { href: "#chick-fries", label: "Chick & Fries" },
  { href: "#deals", label: "Deals" },
  { href: "#fries", label: "Fries" },
  { href: "#sides", label: "Sides" },
  { href: "#drinks", label: "Drinks" },
];

/** Sticky category bar so the whole menu is one tap away while scrolling */
export function MenuCategoryNav() {
  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-[60px] z-30 border-b border-amber-200/70 bg-[#FFFBF5]/95 backdrop-blur-md md:top-[68px]"
    >
      <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] md:justify-center md:px-6">
        {CATEGORIES.map((c) => (
          <a
            key={c.href}
            href={c.href}
            className="shrink-0 whitespace-nowrap rounded-full border border-[#120E0A]/10 bg-white px-4 py-1.5 font-display text-xs font-extrabold text-[#120E0A] shadow-sm transition-colors hover:border-[#ED1B1F] hover:text-[#ED1B1F] sm:text-sm"
          >
            {c.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

interface Portion {
  label: string;
  title: string;
  variants: { label: string; item: MenuItem }[];
}

/** Full / Half / Quarter, with the two quarter pieces as one card */
function toPortions(items: MenuItem[], styleName: string): Portion[] {
  const [full, half, qLeg, qChest] = items;
  return [
    { label: "Full", title: `Full ${styleName}`, variants: [{ label: "", item: full }] },
    { label: "Half", title: `Half ${styleName}`, variants: [{ label: "", item: half }] },
    {
      label: "Quarter",
      title: `Quarter ${styleName}`,
      variants: [
        { label: "Leg", item: qLeg },
        { label: "Chest", item: qChest },
      ],
    },
  ];
}

function FlavorPicker({
  flavor,
  onChange,
}: {
  flavor: SajjiFlavor;
  onChange: (f: SajjiFlavor) => void;
}) {
  return (
    <div className="mb-10 rounded-3xl border border-[#ED1B1F]/15 bg-white p-5 shadow-sm sm:p-6">
      <p className="mb-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#ED1B1F]">
        Step 1
      </p>
      <h3 className="mb-1 font-display text-2xl font-black text-[#120E0A] sm:text-3xl">
        Choose Your Flavor
      </h3>
      <p className="mb-4 text-xs font-medium text-[#2A1D0D]/70 sm:text-sm">
        Classic is our original sajji. Any of the 5 flavors uses the flavored
        price. Prices below update as you pick.
      </p>
      <div className="flex flex-wrap gap-2">
        {FLAVORS.map((f) => {
          const active = f === flavor;
          const color = FLAVOR_COLORS[f];
          return (
            <button
              key={f}
              type="button"
              onClick={() => onChange(f)}
              aria-pressed={active}
              className="flex items-center gap-2 rounded-full border-2 px-4 py-2 font-display text-sm font-extrabold transition-all active:scale-95"
              style={
                active
                  ? { backgroundColor: color, borderColor: color, color: "#fff" }
                  : { borderColor: `${color}55`, color }
              }
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: active ? "#fff" : color }}
              />
              {f}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SajjiPortionCard({
  portion,
  flavor,
}: {
  portion: Portion;
  flavor: SajjiFlavor;
}) {
  const { addItem, openCustomize } = useCart();
  const [variantIdx, setVariantIdx] = useState(0);
  const { item } = portion.variants[variantIdx];
  const price = getSajjiPrice(item, flavor);
  const isClassic = flavor === "Classic";
  const otherPrice = isClassic
    ? item.flavoredPrice ?? item.price
    : item.classicPrice ?? item.price;
  const color = FLAVOR_COLORS[flavor];

  const add = () =>
    addItem({
      itemId: item.id,
      name: isClassic ? item.name : `${item.name} (${flavor})`,
      price,
      qty: 1,
      flavor,
      addons: [],
      image: item.image,
    });

  const customize = () =>
    openCustomize({
      itemId: item.id,
      name: item.name,
      price: item.classicPrice ?? item.price,
      classicPrice: item.classicPrice,
      flavoredPrice: item.flavoredPrice,
      image: item.image,
      flavor,
    });

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
        <Image
          src={item.image}
          alt={portion.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        {item.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-[#ED1B1F] px-3 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md">
            {item.badge}
          </span>
        )}
        {item.serves && (
          <span className="absolute bottom-3 right-3 rounded-full bg-[#120E0A]/90 px-3 py-1 font-display text-[11px] font-black text-[#FFDD00] shadow-md">
            {item.serves}
          </span>
        )}
        <span
          className="absolute bottom-3 left-3 rounded-full px-3 py-1 font-display text-[11px] font-black text-white shadow-md"
          style={{ backgroundColor: color }}
        >
          {flavor}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-xl font-black leading-tight text-[#120E0A]">
          {portion.title}
        </h4>

        {portion.variants.length > 1 && (
          <div className="mt-3 flex gap-2" role="group" aria-label="Piece">
            {portion.variants.map((v, i) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setVariantIdx(i)}
                aria-pressed={i === variantIdx}
                className={`flex-1 rounded-full py-1.5 font-display text-xs font-extrabold transition-colors ${
                  i === variantIdx
                    ? "bg-[#120E0A] text-[#FFDD00]"
                    : "border border-[#120E0A]/15 text-[#120E0A]"
                }`}
              >
                {v.label} · {formatPrice(getSajjiPrice(v.item, flavor))}
              </button>
            ))}
          </div>
        )}

        {item.includes ? (
          <ul className="mt-3 flex-1 space-y-1">
            {item.includes.map((line) => (
              <li
                key={line}
                className="flex items-start gap-2 text-[13px] font-semibold leading-snug text-[#2A1D0D]/85"
              >
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#7A2314]" />
                {line}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 flex-1 text-xs font-medium leading-relaxed text-[#2A1D0D]/75">
            {item.description}
          </p>
        )}

        <div className="mt-4 flex items-end justify-between gap-3 border-t border-gray-100 pt-4">
          <div>
            <div className="font-display text-2xl font-black leading-none text-[#120E0A]">
              {formatPrice(price)}
            </div>
            <div className="mt-1 text-[11px] font-semibold text-[#2A1D0D]/55">
              {isClassic ? "Flavored" : "Classic"} {formatPrice(otherPrice)}
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <button
              type="button"
              onClick={add}
              className="rounded-full bg-[#FFDD00] px-5 py-2.5 font-display text-sm font-black text-[#120E0A] shadow-sm transition-all hover:bg-[#ffe455] active:scale-95"
            >
              + Add
            </button>
            <button
              type="button"
              onClick={customize}
              className="text-[11px] font-bold text-[#7A2314] underline-offset-2 hover:underline"
            >
              Extra dips & sides
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function StyleBlock({
  id,
  title,
  blurb,
  portions,
  flavor,
}: {
  id: string;
  title: string;
  blurb: string;
  portions: Portion[];
  flavor: SajjiFlavor;
}) {
  return (
    <div id={id} className="mb-12">
      <div className="mb-5">
        <h3 className="font-display text-2xl font-black text-[#120E0A] sm:text-3xl">
          {title}
        </h3>
        <p className="mt-1 text-xs font-medium text-[#2A1D0D]/70 sm:text-sm">{blurb}</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portions.map((p) => (
          <SajjiPortionCard key={p.label} portion={p} flavor={flavor} />
        ))}
      </div>
    </div>
  );
}

function PriceChart() {
  return (
    <details className="group rounded-3xl border border-amber-200/70 bg-amber-50/50 p-5 shadow-sm sm:p-6">
      <summary className="cursor-pointer list-none font-display text-base font-black text-[#120E0A]">
        <span className="mr-2 inline-block transition-transform group-open:rotate-90">▸</span>
        Full sajji price chart (Classic vs Flavored)
      </summary>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-amber-200/60 text-[10px] font-extrabold uppercase tracking-wider text-[#7A2314]">
              <th className="py-2 pr-3">Portion</th>
              <th className="py-2 pr-3">Rice · Classic</th>
              <th className="py-2 pr-3">Rice · Flavored</th>
              <th className="py-2 pr-3">Chick & Fries · Classic</th>
              <th className="py-2">Chick & Fries · Flavored</th>
            </tr>
          </thead>
          <tbody>
            {SAJJI_PRICE_ROWS.map((row) => (
              <tr key={row.label} className="border-b border-amber-100/60">
                <td className="py-2.5 pr-3 font-semibold">{row.label}</td>
                <td className="py-2.5 pr-3 font-bold">{formatPrice(row.riceClassic)}</td>
                <td className="py-2.5 pr-3 font-bold text-[#ED1B1F]">
                  {formatPrice(row.riceFlavored)}
                </td>
                <td className="py-2.5 pr-3 font-bold">{formatPrice(row.chickFriesClassic)}</td>
                <td className="py-2.5 font-bold text-[#ED1B1F]">
                  {formatPrice(row.chickFriesFlavored)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

const RICE_PORTIONS = toPortions(RICE_SAJJI, "Rice Sajji");
const CHICK_FRIES_PORTIONS = toPortions(CHICK_FRIES_SAJJI, "Chick & Fries");

export function SajjiSection() {
  const [flavor, setFlavor] = useState<SajjiFlavor>("Classic");

  return (
    <section id="menu" className="bg-gradient-to-b from-amber-50/80 to-[#FFFBF5] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-8">
          <p className="mb-0.5 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#ED1B1F]">
            Slow-Roasted Rotisserie
          </p>
          <h2 className="font-display text-3xl font-black tracking-tight text-[#120E0A] md:text-5xl">
            Our Sajji Menu
          </h2>
        </div>

        <FlavorPicker flavor={flavor} onChange={setFlavor} />

        <p className="mb-4 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#ED1B1F]">
          Step 2 · Pick your sajji
        </p>
        <StyleBlock
          id="rice-sajji"
          title="Rice Sajji"
          blurb="Whole roasted sajji served over spiced rice with raita and tomato chutney."
          portions={RICE_PORTIONS}
          flavor={flavor}
        />
        <StyleBlock
          id="chick-fries"
          title="Chick & Fries"
          blurb="Rotisserie chicken with fries, garlic & hot sauce dips and thin saj breads."
          portions={CHICK_FRIES_PORTIONS}
          flavor={flavor}
        />

        <PriceChart />
      </div>
    </section>
  );
}
