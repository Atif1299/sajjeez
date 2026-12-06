"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  CartItem,
  CART_KEY,
  CUSTOMER_KEY,
  CustomerInfo,
  loadJson,
  saveJson,
  cartTotal,
} from "@/lib/store";

interface CartContextValue {
  items: CartItem[];
  customer: CustomerInfo;
  setCustomer: (c: CustomerInfo) => void;
  addItem: (item: Omit<CartItem, "cartId">) => void;
  removeItem: (cartId: string) => void;
  updateQty: (cartId: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  customizeItem: {
    itemId: string;
    name: string;
    price: number;
    classicPrice?: number;
    flavoredPrice?: number;
    flavor?: string;
    image: string;
  } | null;
  openCustomize: (item: {
    itemId: string;
    name: string;
    price: number;
    classicPrice?: number;
    flavoredPrice?: number;
    flavor?: string;
    image: string;
  }) => void;
  closeCustomize: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [customer, setCustomerState] = useState<CustomerInfo>({
    name: "",
    address: "",
    notes: "",
  });
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [customizeItem, setCustomizeItem] = useState<
    CartContextValue["customizeItem"]
  >(null);

  useEffect(() => {
    setItems(loadJson<CartItem[]>(CART_KEY, []));
    setCustomerState(
      loadJson<CustomerInfo>(CUSTOMER_KEY, { name: "", address: "", notes: "" })
    );
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveJson(CART_KEY, items);
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveJson(CUSTOMER_KEY, customer);
  }, [customer, hydrated]);

  const setCustomer = useCallback((c: CustomerInfo) => {
    setCustomerState(c);
  }, []);

  const addItem = useCallback((item: Omit<CartItem, "cartId">) => {
    setItems((prev) => {
      const existing = prev.find(
        (p) =>
          p.itemId === item.itemId &&
          p.flavor === item.flavor &&
          JSON.stringify(p.addons || []) === JSON.stringify(item.addons || [])
      );
      if (existing) {
        return prev.map((p) =>
          p.cartId === existing.cartId
            ? { ...p, qty: p.qty + item.qty }
            : p
        );
      }
      return [
        ...prev,
        { ...item, cartId: `${item.itemId}-${Date.now()}-${Math.random()}` },
      ];
    });
    setCartOpen(true);
  }, []);

  const removeItem = useCallback((cartId: string) => {
    setItems((prev) => prev.filter((i) => i.cartId !== cartId));
  }, []);

  const updateQty = useCallback((cartId: string, qty: number) => {
    if (qty < 1) {
      setItems((prev) => prev.filter((i) => i.cartId !== cartId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.cartId === cartId ? { ...i, qty } : i))
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      customer,
      setCustomer,
      addItem,
      removeItem,
      updateQty,
      clearCart,
      total: cartTotal(items),
      count: items.reduce((s, i) => s + i.qty, 0),
      cartOpen,
      setCartOpen,
      customizeItem,
      openCustomize: setCustomizeItem,
      closeCustomize: () => setCustomizeItem(null),
    }),
    [
      items,
      customer,
      setCustomer,
      addItem,
      removeItem,
      updateQty,
      clearCart,
      cartOpen,
      customizeItem,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
