"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  formatPrice,
  getSajjiPrice,
  SAJJI_ADDONS,
  type SajjiFlavor,
  FLAVORS,
} from "@/lib/menu";
import { useCart } from "@/context/CartContext";

export function CustomizeModal() {
  const { customizeItem, closeCustomize, addItem } = useCart();
  const [flavor, setFlavor] = useState<SajjiFlavor>("Classic");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (customizeItem) {
      const start = customizeItem.flavor as SajjiFlavor | undefined;
      setFlavor(start && FLAVORS.includes(start) ? start : "Classic");
      setSelectedAddons([]);
      setQty(1);
    }
  }, [customizeItem]);

  if (!customizeItem) return null;

  const basePrice = getSajjiPrice(customizeItem, flavor);
  const addonTotal = SAJJI_ADDONS.filter((a) =>
    selectedAddons.includes(a.id)
  ).reduce((s, a) => s + a.price, 0);
  const unit = basePrice + addonTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    const labels = SAJJI_ADDONS.filter((a) =>
      selectedAddons.includes(a.id)
    ).map((a) => a.label);
    const displayName =
      flavor === "Classic"
        ? customizeItem.name
        : `${customizeItem.name} (${flavor})`;
    addItem({
      itemId: customizeItem.itemId,
      name: displayName,
      price: unit,
      qty,
      flavor,
      addons: labels,
      image: customizeItem.image,
    });
    closeCustomize();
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
              Choose Your Flavor & add-ons
            </p>
            <p className="mt-1 font-bold text-[var(--brand-red)]">
              {formatPrice(basePrice)} base
            </p>
          </div>
        </div>

        <div className="mb-5">
          <h4 className="mb-2 text-sm font-bold uppercase tracking-wide">
            Choose Your Flavor
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {FLAVORS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFlavor(f)}
                className={`rounded-xl px-2 py-2.5 text-xs font-semibold sm:text-sm ${
                  flavor === f
                    ? "bg-[var(--brand-red)] text-white"
                    : "border border-black/10 bg-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          {flavor !== "Classic" && (
            <p className="mt-2 text-xs text-[var(--charcoal)]/60">
              Flavored price applied ({formatPrice(basePrice)})
            </p>
          )}
        </div>

        <div className="mb-5">
          <h4 className="mb-2 text-sm font-bold uppercase tracking-wide">
            Add-ons
          </h4>
          <div className="space-y-2">
            {SAJJI_ADDONS.map((a) => (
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
