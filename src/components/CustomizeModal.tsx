"use client";

import Image from "next/image";
import { useState } from "react";
import { formatPrice, type SpiceLevel } from "@/lib/menu";
import { useCart } from "@/context/CartContext";

const SPICES: SpiceLevel[] = ["Mild", "Medium", "Spicy", "Extra Spicy"];
const ADDONS = [
  { id: "extra-raita", label: "Extra Raita", price: 50 },
  { id: "extra-naan", label: "Extra Naan", price: 60 },
  { id: "extra-fries", label: "Extra Fries", price: 150 },
  { id: "salad", label: "Extra Salad", price: 120 },
];

export function CustomizeModal() {
  const { customizeItem, closeCustomize, addItem } = useCart();
  const [spice, setSpice] = useState<SpiceLevel>("Medium");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [qty, setQty] = useState(1);

  if (!customizeItem) return null;

  const addonTotal = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (s, a) => s + a.price,
    0
  );
  const unit = customizeItem.price + addonTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    const labels = ADDONS.filter((a) => selectedAddons.includes(a.id)).map(
      (a) => a.label
    );
    addItem({
      itemId: customizeItem.itemId,
      name: customizeItem.name,
      price: unit,
      qty,
      spice,
      addons: labels,
      image: customizeItem.image,
    });
    closeCustomize();
    setSpice("Medium");
    setSelectedAddons([]);
    setQty(1);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        aria-label="Close"
        onClick={closeCustomize}
      />
      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[var(--cream)] p-6 shadow-2xl sm:rounded-3xl">
        <div className="mb-4 flex gap-4">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl">
            <Image
              src={customizeItem.image}
              alt={customizeItem.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold">
              {customizeItem.name}
            </h3>
            <p className="text-sm text-[var(--charcoal)]/60">
              Customize spiciness & add-ons
            </p>
            <p className="mt-1 font-bold text-[var(--brand-red)]">
              {formatPrice(customizeItem.price)} base
            </p>
          </div>
        </div>

        <div className="mb-5">
          <h4 className="mb-2 text-sm font-bold uppercase tracking-wide">
            Spiciness
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SPICES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpice(s)}
                className={`rounded-xl py-2.5 text-sm font-semibold ${
                  spice === s
                    ? "bg-[var(--brand-red)] text-white"
                    : "border border-black/10 bg-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <h4 className="mb-2 text-sm font-bold uppercase tracking-wide">
            Add-ons
          </h4>
          <div className="space-y-2">
            {ADDONS.map((a) => (
              <label
                key={a.id}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-black/5 bg-white px-4 py-3"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={selectedAddons.includes(a.id)}
                    onChange={() => toggleAddon(a.id)}
                    className="h-4 w-4 accent-[var(--brand-red)]"
                  />
                  {a.label}
                </span>
                <span className="text-sm font-semibold text-[var(--brand-red)]">
                  +{formatPrice(a.price)}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between">
          <span className="text-sm font-bold">Quantity</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="h-9 w-9 rounded-full border border-black/10 font-bold"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <span className="w-6 text-center font-bold">{qty}</span>
            <button
              type="button"
              className="h-9 w-9 rounded-full border border-black/10 font-bold"
              onClick={() => setQty((q) => q + 1)}
            >
              +
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="w-full rounded-full bg-[var(--brand-red)] py-3.5 text-sm font-bold text-white hover:bg-[var(--deep-red-hover)]"
        >
          Add to Cart — {formatPrice(unit * qty)}
        </button>
      </div>
    </div>
  );
}
