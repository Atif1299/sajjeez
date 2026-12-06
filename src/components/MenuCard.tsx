"use client";

import Image from "next/image";
import { useState } from "react";
import {
  MenuItem,
  formatPrice,
  whatsappItemLink,
  FAMILY_DEAL_FEATURES,
} from "@/lib/menu";
import { useCart } from "@/context/CartContext";

function FamilyDealModal({
  item,
  onClose,
}: {
  item: MenuItem;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [full1, setFull1] = useState<"Rice Sajji" | "Chick & Fries">(
    "Rice Sajji"
  );
  const [full2, setFull2] = useState<"Rice Sajji" | "Chick & Fries">(
    "Chick & Fries"
  );

  const handleAdd = () => {
    addItem({
      itemId: item.id,
      name: item.name,
      price: item.price,
      qty: 1,
      image: item.image,
      addons: [`Full 1: ${full1}`, `Full 2: ${full2}`],
      flavor: "Classic",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        aria-label="Close"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <h3 className="font-display text-xl font-black">{item.name}</h3>
        <p className="mt-1 text-sm text-[#2A1D0D]/70">
          Choose your two full sajji (Classic only)
        </p>
        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase">
              Full Sajji 1
            </label>
            <select
              value={full1}
              onChange={(e) =>
                setFull1(e.target.value as "Rice Sajji" | "Chick & Fries")
              }
              className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm"
            >
              <option value="Rice Sajji">Rice Sajji</option>
              <option value="Chick & Fries">Chick & Fries</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold uppercase">
              Full Sajji 2
            </label>
            <select
              value={full2}
              onChange={(e) =>
                setFull2(e.target.value as "Rice Sajji" | "Chick & Fries")
              }
              className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm"
            >
              <option value="Rice Sajji">Rice Sajji</option>
              <option value="Chick & Fries">Chick & Fries</option>
            </select>
          </div>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="mt-5 w-full rounded-full bg-[#ED1B1F] py-3.5 text-sm font-bold text-white"
        >
          Add to Cart — {formatPrice(item.price)}
        </button>
      </div>
    </div>
  );
}

export function FamilyFeastCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();
  const [showPicker, setShowPicker] = useState(false);

  const handleAdd = () => {
    if (item.familyDealPicker) {
      setShowPicker(true);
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
    <>
      <article className="overflow-hidden rounded-3xl border border-[#ED1B1F]/20 bg-white shadow-sm">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="group relative min-h-[260px] cursor-pointer overflow-hidden bg-gradient-to-br from-[#7A2314] to-[#120E0A] sm:min-h-[340px] lg:col-span-6 lg:min-h-[420px]">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#FFDD00] px-3.5 py-1 font-display text-xs font-black uppercase tracking-wider text-[#120E0A] shadow-lg">
                FAMILY DEAL
              </span>
              {item.badge && (
                <span className="flex items-center gap-1 rounded-full bg-[#ED1B1F] px-3.5 py-1 font-display text-xs font-bold text-white shadow-lg">
                  {item.badge}
                </span>
              )}
            </div>
            <div className="absolute bottom-4 left-4 right-4 z-10 block text-white lg:hidden">
              {item.serves && (
                <p className="font-display text-xs font-bold text-[#FFDD00]">
                  {item.serves}
                </p>
              )}
              <h3 className="font-display text-2xl font-black">{item.name}</h3>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <div className="mb-2 flex items-start justify-between gap-4">
                <h3 className="hidden cursor-pointer font-display text-3xl font-black leading-tight text-[#120E0A] transition-colors hover:text-[#ED1B1F] lg:block">
                  {item.name}
                </h3>
              </div>
              {item.serves && (
                <p className="mb-6 flex w-fit items-center gap-2 rounded-xl border border-amber-100/70 bg-amber-50/80 px-3.5 py-2 font-display text-xs font-extrabold text-[#C79A5D] sm:text-sm">
                  {item.serves} • Perfect for 8 – 10 Family & Friends
                </p>
              )}
              <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {FAMILY_DEAL_FEATURES.map((f) => (
                  <div
                    key={f}
                    className="flex items-center gap-2.5 rounded-xl border border-amber-100/80 bg-[#FFFBF5] p-3 text-xs font-bold text-[#2A1D0D] shadow-sm sm:text-sm"
                  >
                    <span className="text-[#ED1B1F]">✓</span>
                    {f}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center">
              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                  Deal Price
                </span>
                <div className="font-display text-3xl font-black text-[#ED1B1F] sm:text-4xl">
                  {formatPrice(item.price)}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 cursor-pointer whitespace-nowrap rounded-full bg-[#FFDD00] px-5 py-3 font-display text-xs font-black text-[#120E0A] shadow-md transition-all hover:bg-[#ffe455] active:scale-95 sm:flex-initial"
                >
                  + Add to Cart
                </button>
                <a
                  href={whatsappItemLink(item.name, item.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#ED1B1F] px-5 py-3 font-display text-xs font-extrabold text-white shadow-md transition-all hover:bg-[#BA0004] active:scale-95 sm:flex-initial"
                >
                  WhatsApp Order
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
      {showPicker && (
        <FamilyDealModal item={item} onClose={() => setShowPicker(false)} />
      )}
    </>
  );
}

/** Grid card for deals / sajji */
export function MenuCard({
  item,
  compact = false,
}: {
  item: MenuItem;
  compact?: boolean;
}) {
  const { addItem, openCustomize } = useCart();

  const displayPrice =
    item.classicPrice != null ? item.classicPrice : item.price;
  const hasDualPricing =
    item.classicPrice != null && item.flavoredPrice != null;

  const handleAdd = () => {
    if (item.customizable) {
      openCustomize({
        itemId: item.id,
        name: item.name,
        price: item.classicPrice ?? item.price,
        classicPrice: item.classicPrice,
        flavoredPrice: item.flavoredPrice,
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

  if (
    compact &&
    (item.category === "fries" ||
      item.category === "sides" ||
      item.category === "drinks" ||
      item.category === "sparkling")
  ) {
    return (
      <article className="group flex flex-col justify-between rounded-2xl border border-amber-100/70 bg-[#FFFBF5] p-4 transition-all duration-300 hover:border-amber-300/80 hover:shadow-md">
        <div className="relative mb-3.5 h-32 w-full overflow-hidden rounded-xl border border-amber-100/50 bg-gradient-to-br from-amber-50 to-orange-50">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="200px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <h5 className="mb-1 line-clamp-2 font-display text-sm font-extrabold leading-snug text-[#120E0A]">
          {item.name}
        </h5>
        {item.badge && (
          <span className="mb-1 w-fit rounded-full bg-[#ED1B1F] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white shadow-sm">
            {item.badge}
          </span>
        )}
        <p className="mb-3 line-clamp-2 text-[11px] leading-tight text-[#2A1D0D]/60">
          {item.description}
        </p>
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-lg font-black text-[#ED1B1F]">
            {formatPrice(displayPrice)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            className="cursor-pointer rounded-full bg-[#FFDD00] px-3.5 py-2 font-display text-xs font-bold text-[#120E0A] shadow-sm transition-all hover:bg-[#ffe455] active:scale-95"
          >
            Add
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />
        {item.badge && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-[#ED1B1F] px-3 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md">
            {item.badge}
          </span>
        )}
        {item.serves && (
          <span className="absolute bottom-3 right-3 z-10 rounded-full border border-[#FFDD00]/30 bg-[#120E0A]/90 px-3 py-1 font-display text-[11px] font-black text-[#FFDD00] shadow-md backdrop-blur-md">
            {item.serves}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h4 className="mb-2 cursor-pointer font-display text-xl font-black leading-tight text-[#120E0A] transition-colors group-hover:text-[#ED1B1F]">
          {item.name}
        </h4>
        {item.includes ? (
          <ul className="mb-4 flex-1 space-y-1.5">
            {item.includes.map((line) => (
              <li
                key={line}
                className="flex items-start gap-2 text-sm font-semibold text-[#2A1D0D]"
              >
                <span className="mt-0.5 text-[#ED1B1F]">✓</span>
                {line}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mb-4 flex-1 text-xs font-medium leading-relaxed text-[#2A1D0D]/75">
            {item.description}
          </p>
        )}
        {item.customizable && (
          <button
            type="button"
            onClick={() =>
              openCustomize({
                itemId: item.id,
                name: item.name,
                price: item.classicPrice ?? item.price,
                classicPrice: item.classicPrice,
                flavoredPrice: item.flavoredPrice,
                image: item.image,
              })
            }
            className="mb-3 self-start text-left text-[11px] font-bold text-[#7A2314] underline-offset-2 hover:underline"
          >
            Choose Your Flavor & Add-ons
          </button>
        )}
        <div className="mt-auto flex items-center justify-between border-t border-gray-100/70 pt-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-gray-400">
              {item.category === "deals" ? "Deal Price" : "Price"}
            </span>
            {hasDualPricing ? (
              <div className="mt-0.5 space-y-0.5">
                <div className="font-display text-lg font-black leading-tight text-[#120E0A]">
                  Classic {formatPrice(item.classicPrice!)}
                </div>
                <div className="font-display text-sm font-bold text-[#ED1B1F]">
                  Flavored {formatPrice(item.flavoredPrice!)}
                </div>
              </div>
            ) : (
              <div className="font-display text-2xl font-black text-[#120E0A]">
                {formatPrice(item.price)}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="cursor-pointer whitespace-nowrap rounded-full bg-[#FFDD00] px-4 py-2.5 font-display text-xs font-black text-[#120E0A] shadow-sm transition-all hover:bg-[#ffe455] active:scale-95"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
