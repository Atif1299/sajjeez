"use client";

import Image from "next/image";
import {
  MenuItem,
  formatPrice,
  whatsappItemLink,
  FAMILY_FEAST_FEATURES,
} from "@/lib/menu";
import { useCart } from "@/context/CartContext";

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded bg-[var(--brand-red)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
      {children}
    </span>
  );
}

export function MenuCard({
  item,
  compact = false,
}: {
  item: MenuItem;
  compact?: boolean;
}) {
  const { addItem, openCustomize } = useCart();

  const handleAdd = () => {
    if (item.customizable) {
      openCustomize({
        itemId: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
      });
      return;
    }
    addItem({
      itemId: item.id,
      name: item.name,
      price: item.price,
      qty: 1,
      image: item.image,
    });
  };

  return (
    <article
      className={`group flex overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:shadow-md ${
        compact ? "flex-col" : "flex-col sm:flex-row"
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#fff5e8] ${
          compact ? "aspect-[4/3] w-full" : "aspect-[4/3] w-full sm:w-2/5 sm:aspect-auto sm:min-h-[180px]"
        }`}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {item.badge && (
          <div className="absolute left-3 top-3">
            <Badge>{item.badge}</Badge>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          {item.serves && (
            <span className="text-xs font-semibold text-[var(--accent-gold)]">
              {item.serves}
            </span>
          )}
        </div>
        <h4 className="font-display text-lg font-bold text-[var(--charcoal)]">
          {item.name}
        </h4>
        <p className="mt-1 flex-1 text-sm leading-relaxed text-[var(--charcoal)]/70">
          {item.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-xs font-medium uppercase tracking-wide text-[var(--charcoal)]/50">
              {item.category === "deals" ? "Deal Price" : "Price"}
            </span>
            <div className="font-display text-xl font-bold text-[var(--brand-red)]">
              {formatPrice(item.price)}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {item.customizable && (
              <button
                type="button"
                onClick={() =>
                  openCustomize({
                    itemId: item.id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                  })
                }
                className="rounded-full border border-[var(--charcoal)]/15 px-3 py-2 text-xs font-semibold transition hover:border-[var(--brand-red)] hover:text-[var(--brand-red)]"
              >
                Customize Spiciness & Add-ons
              </button>
            )}
            <button
              type="button"
              onClick={handleAdd}
              className="rounded-full bg-[var(--brand-red)] px-4 py-2 text-sm font-bold text-white transition hover:bg-[var(--deep-red-hover)]"
            >
              {item.id === "family-feast" ? "+ Add to Cart" : "Add"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function FamilyFeastCard({ item }: { item: MenuItem }) {
  const { openCustomize } = useCart();

  return (
    <article className="overflow-hidden rounded-3xl border border-[var(--brand-red)]/20 bg-gradient-to-br from-white to-[#fff8f0] shadow-lg lg:grid lg:grid-cols-2">
      <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[360px]">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="rounded bg-[var(--near-black)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--brand-yellow)]">
            FAMILY FEAST
          </span>
          {item.badge && (
            <span className="rounded bg-[var(--brand-red)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
              {item.badge}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-8">
        {item.serves && (
          <span className="mb-2 text-sm font-bold text-[var(--accent-gold)]">
            {item.serves}
          </span>
        )}
        <h3 className="font-display text-3xl font-extrabold text-[var(--charcoal)]">
          {item.name}
        </h3>
        <p className="mt-2 text-[var(--charcoal)]/70">{item.description}</p>
        <ul className="mt-5 space-y-2">
          {FAMILY_FEAST_FEATURES.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm font-medium">
              <span className="mt-0.5 text-[var(--brand-red)]">✓</span>
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-[var(--charcoal)]/50">
              Special Combo Price
            </div>
            <div className="font-display text-3xl font-extrabold text-[var(--brand-red)]">
              {formatPrice(item.price)}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                openCustomize({
                  itemId: item.id,
                  name: item.name,
                  price: item.price,
                  image: item.image,
                })
              }
              className="rounded-full bg-[var(--brand-red)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--deep-red-hover)]"
            >
              + Add to Cart
            </button>
            <a
              href={whatsappItemLink(item.name, item.price)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-green-600 px-5 py-3 text-sm font-bold text-green-700 hover:bg-green-50"
            >
              WhatsApp Order
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
