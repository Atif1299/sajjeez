"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Order,
  OrderStatus,
  deleteOrder,
  loadOrders,
  updateOrderStatus,
} from "@/lib/store";
import { WHATSAPP_NUMBER, formatPrice } from "@/lib/menu";

const STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Completed",
  "Cancelled",
];

const STATUS_EMOJI: Record<OrderStatus, string> = {
  Pending: "⏳",
  Confirmed: "✅",
  Preparing: "🔥",
  "Out for Delivery": "🛵",
  Completed: "🎉",
  Cancelled: "❌",
};

const FILTERS = [
  "All Orders",
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Completed",
] as const;

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Orders");
  const [search, setSearch] = useState("");
  const [detailId, setDetailId] = useState<string | null>(null);

  const refresh = useCallback(() => {
    setOrders(loadOrders());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { "All Orders": orders.length };
    STATUSES.forEach((s) => {
      c[s] = orders.filter((o) => o.status === s).length;
    });
    return c;
  }, [orders]);

  const filtered = useMemo(() => {
    let list = orders;
    if (filter !== "All Orders") {
      list = list.filter((o) => o.status === filter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (o) =>
          o.orderId.toLowerCase().includes(q) ||
          o.customer.name.toLowerCase().includes(q) ||
          o.customer.address.toLowerCase().includes(q)
      );
    }
    return list;
  }, [orders, filter, search]);

  const onStatus = (id: string, status: OrderStatus) => {
    setOrders(updateOrderStatus(id, status));
  };

  const onDelete = (id: string) => {
    if (!confirm("Delete this order record?")) return;
    setOrders(deleteOrder(id));
  };

  const whatsappUpdate = (order: Order) => {
    const msg = encodeURIComponent(
      `Hi ${order.customer.name}, your Sajjeez order ${order.orderId} is now: ${order.status}. Total Rs. ${order.total}. Thank you!`
    );
    const phone = order.customer.phone?.replace(/\D/g, "") || WHATSAPP_NUMBER;
    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
  };

  const detail = orders.find((o) => o.orderId === detailId);

  return (
    <div className="min-h-screen bg-[#fff5e8]">
      <header className="border-b border-black/10 bg-[var(--near-black)] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold">
              Sajjeez Owner Portal
            </h1>
            <p className="text-sm text-white/60">
              Order Management & Analytics
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/"
              className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10"
            >
              Back to Store
            </Link>
            <button
              type="button"
              onClick={refresh}
              className="rounded-full bg-[var(--brand-yellow)] px-4 py-2 text-sm font-bold text-[var(--near-black)]"
            >
              Refresh Data
            </button>
          </div>
        </div>
      </header>

      <div className="border-b border-amber-300 bg-amber-100 px-4 py-3 text-center text-sm font-semibold text-amber-900">
        Demo only: these are sample orders stored in this browser. Real website
        orders arrive on WhatsApp at 0315-384-6388.
      </div>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-bold ${filter === f
                  ? "bg-[var(--brand-red)] text-white"
                  : "border border-black/10 bg-white"
                }`}
            >
              {f} {counts[f] ?? 0}
            </button>
          ))}
        </div>

        <div className="mb-6">
          <input
            type="search"
            placeholder="Search Order ID (#SAJ), Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[var(--brand-red)]"
          />
        </div>

        <h3 className="mb-4 font-display text-xl font-bold">
          Customer Orders ({filtered.length})
        </h3>

        <div className="space-y-4">
          {filtered.length === 0 && (
            <p className="rounded-2xl bg-white p-8 text-center text-[var(--charcoal)]/60">
              No orders match this filter.
            </p>
          )}
          {filtered.map((order) => (
            <article
              key={order.orderId}
              className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="font-display text-lg font-bold">
                    {order.orderId}
                  </div>
                  <div className="font-semibold">{order.customer.name}</div>
                  <p className="mt-1 text-sm text-[var(--charcoal)]/70">
                    {order.customer.address}
                  </p>
                  <p className="mt-1 text-xs text-[var(--charcoal)]/50">
                    {new Date(order.createdAt).toLocaleString()} ·{" "}
                    {order.orderType}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-display text-xl font-extrabold text-[var(--brand-red)]">
                    {formatPrice(order.total)}
                  </div>
                  <select
                    value={order.status}
                    onChange={(e) =>
                      onStatus(order.orderId, e.target.value as OrderStatus)
                    }
                    className="mt-2 rounded-lg border border-black/10 bg-[#fff8f0] px-2 py-1.5 text-sm font-semibold"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {STATUS_EMOJI[s]} {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setDetailId(order.orderId)}
                  className="rounded-full border border-black/10 px-4 py-2 text-xs font-bold hover:border-[var(--brand-red)]"
                >
                  View Full Details
                </button>
                <button
                  type="button"
                  onClick={() => whatsappUpdate(order)}
                  className="rounded-full bg-green-600 px-4 py-2 text-xs font-bold text-white"
                >
                  Send WhatsApp Client Update
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(order.orderId)}
                  className="rounded-full bg-red-50 px-4 py-2 text-xs font-bold text-red-700"
                >
                  Delete Record
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            onClick={() => setDetailId(null)}
            aria-label="Close"
          />
          <div className="relative max-h-[85vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="font-display text-xl font-bold">{detail.orderId}</h3>
            <p className="text-sm text-[var(--charcoal)]/60">
              {detail.status} · {detail.orderType}
            </p>
            <div className="mt-4 space-y-1 text-sm">
              <p>
                <strong>Customer:</strong> {detail.customer.name}
              </p>
              <p>
                <strong>Address:</strong> {detail.customer.address}
              </p>
              {detail.customer.notes && (
                <p>
                  <strong>Notes:</strong> {detail.customer.notes}
                </p>
              )}
            </div>
            <ul className="mt-4 space-y-2 border-t border-black/5 pt-4">
              {detail.items.map((i) => (
                <li key={i.cartId} className="flex justify-between text-sm">
                  <span>
                    {i.qty}× {i.name}
                    {i.flavor && i.flavor !== "Classic" ? ` (${i.flavor})` : ""}
                  </span>
                  <span className="font-semibold">
                    {formatPrice(i.price * i.qty)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between border-t border-black/5 pt-4 font-bold">
              <span>Total</span>
              <span className="text-[var(--brand-red)]">
                {formatPrice(detail.total)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDetailId(null)}
              className="mt-5 w-full rounded-full bg-[var(--brand-red)] py-3 text-sm font-bold text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
