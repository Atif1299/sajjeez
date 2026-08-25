"use client";

import Image from "next/image";
import { useState } from "react";
import { formatPrice, WHATSAPP_NUMBER } from "@/lib/menu";
import { useCart } from "@/context/CartContext";
import {
  placeOrder,
  whatsappOrderMessage,
  OrderType,
} from "@/lib/store";

export function CartDrawer() {
  const {
    items,
    total,
    cartOpen,
    setCartOpen,
    updateQty,
    removeItem,
    clearCart,
    customer,
    setCustomer,
  } = useCart();
  const [orderType, setOrderType] = useState<OrderType>("delivery");
  const [placing, setPlacing] = useState(false);

  if (!cartOpen) return null;

  const handleCheckout = (viaWhatsApp: boolean) => {
    if (!items.length) return;
    if (!customer.name.trim()) {
      alert("Please enter your name.");
      return;
    }
    if (orderType === "delivery" && !customer.address.trim()) {
      alert("Please enter your delivery address.");
      return;
    }
    setPlacing(true);
    const order = placeOrder(
      {
        ...customer,
        address:
          orderType === "pickup" ? "Pickup at Branch" : customer.address,
      },
      items,
      orderType
    );
    clearCart();
    setPlacing(false);
    setCartOpen(false);
    if (viaWhatsApp) {
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappOrderMessage(order)}`,
        "_blank"
      );
    } else {
      alert(`Order ${order.orderId} placed! View it in the Owner Portal.`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        aria-label="Close cart"
        onClick={() => setCartOpen(false)}
      />
      <aside className="relative flex h-full w-full max-w-md flex-col bg-[var(--cream)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <h2 className="font-display text-xl font-bold">Your Order</h2>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="rounded-full p-2 hover:bg-black/5"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="py-12 text-center text-[var(--charcoal)]/60">
              Your cart is empty. Add some sajji!
            </p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.cartId}
                  className="flex gap-3 rounded-xl border border-black/5 bg-white p-3"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#fff5e8]">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold leading-tight">{item.name}</div>
                    {item.flavor && item.flavor !== "Classic" && (
                      <div className="text-xs text-[var(--brand-red)]">
                        Flavor: {item.flavor}
                      </div>
                    )}
                    {item.addons && item.addons.length > 0 && (
                      <div className="text-xs text-[var(--charcoal)]/60">
                        + {item.addons.join(", ")}
                      </div>
                    )}
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-sm font-bold text-[var(--brand-red)]">
                        {formatPrice(item.price * item.qty)}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          className="h-7 w-7 rounded-full border border-black/10 font-bold"
                          onClick={() => updateQty(item.cartId, item.qty - 1)}
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-sm font-semibold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          className="h-7 w-7 rounded-full border border-black/10 font-bold"
                          onClick={() => updateQty(item.cartId, item.qty + 1)}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          className="ml-1 text-xs text-red-600"
                          onClick={() => removeItem(item.cartId)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {items.length > 0 && (
            <div className="mt-6 space-y-3">
              <div className="flex gap-2">
                {(["delivery", "pickup"] as OrderType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setOrderType(t)}
                    className={`flex-1 rounded-full py-2 text-sm font-bold capitalize ${orderType === t
                        ? "bg-[var(--brand-red)] text-white"
                        : "border border-black/10 bg-white"
                      }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Your name"
                value={customer.name}
                onChange={(e) =>
                  setCustomer({ ...customer, name: e.target.value })
                }
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[var(--brand-red)]"
              />
              {orderType === "delivery" && (
                <textarea
                  placeholder="Delivery address"
                  value={customer.address}
                  onChange={(e) =>
                    setCustomer({ ...customer, address: e.target.value })
                  }
                  rows={2}
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[var(--brand-red)]"
                />
              )}
              <textarea
                placeholder="Order notes (optional)"
                value={customer.notes}
                onChange={(e) =>
                  setCustomer({ ...customer, notes: e.target.value })
                }
                rows={2}
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[var(--brand-red)]"
              />
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-black/10 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-display text-2xl font-extrabold text-[var(--brand-red)]">
                {formatPrice(total)}
              </span>
            </div>
            <button
              type="button"
              disabled={placing}
              onClick={() => handleCheckout(true)}
              className="mb-2 w-full rounded-full bg-green-600 py-3.5 text-sm font-bold text-white hover:bg-green-700 disabled:opacity-60"
            >
              Place Order via WhatsApp
            </button>
            <button
              type="button"
              disabled={placing}
              onClick={() => handleCheckout(false)}
              className="w-full rounded-full bg-[var(--brand-red)] py-3.5 text-sm font-bold text-white hover:bg-[var(--deep-red-hover)] disabled:opacity-60"
            >
              Place Order
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
