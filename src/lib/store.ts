export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Preparing"
  | "Out for Delivery"
  | "Completed"
  | "Cancelled";

export type OrderType = "delivery" | "pickup";

export interface CartItem {
  cartId: string;
  itemId: string;
  name: string;
  price: number;
  qty: number;
  flavor?: string;
  addons?: string[];
  image: string;
}

export interface CustomerInfo {
  name: string;
  address: string;
  notes: string;
  phone?: string;
}

export interface Order {
  orderId: string;
  createdAt: string;
  orderType: OrderType;
  customer: CustomerInfo;
  items: CartItem[];
  total: number;
  status: OrderStatus;
}

export const CART_KEY = "sajjeez_cart_v1";
export const ORDERS_KEY = "sajjeez_orders_v1";
export const CUSTOMER_KEY = "sajjeez_customer_v1";

export const SEED_ORDERS: Order[] = [
  {
    orderId: "#SAJ-9104",
    createdAt: new Date().toISOString(),
    orderType: "delivery",
    customer: {
      name: "Usman Chaudhry",
      address: "House 42-B, Street 7, Garhi Shahu, Lahore",
      notes: "Extra tomato chutney",
      phone: "03001234567",
    },
    items: [
      {
        cartId: "s1",
        itemId: "full-chick-fries",
        name: "Full Chick & Fries (Peri-Peri)",
        price: 3520,
        qty: 1,
        flavor: "Peri-Peri",
        image: "",
      },
    ],
    total: 3520,
    status: "Out for Delivery",
  },
  {
    orderId: "#SAJ-9105",
    createdAt: new Date().toISOString(),
    orderType: "delivery",
    customer: {
      name: "Ayesha Khan",
      address: "Plaza 12, Allama Iqbal Road, Lahore",
      notes: "",
      phone: "03007654321",
    },
    items: [
      {
        cartId: "s2",
        itemId: "deal-01",
        name: "Deal 01",
        price: 1350,
        qty: 1,
        flavor: "Classic",
        image: "",
      },
    ],
    total: 1350,
    status: "Preparing",
  },
  {
    orderId: "#SAJ-9106",
    createdAt: new Date().toISOString(),
    orderType: "pickup",
    customer: {
      name: "Bilal Ahmed",
      address: "Pickup at Branch",
      notes: "",
      phone: "03111111111",
    },
    items: [
      {
        cartId: "s3",
        itemId: "half-rice",
        name: "Half Rice Chicken Sajji",
        price: 1500,
        qty: 2,
        flavor: "Classic",
        image: "",
      },
    ],
    total: 3000,
    status: "Completed",
  },
];

export function loadJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJson<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function loadOrders(): Order[] {
  if (typeof window === "undefined") return SEED_ORDERS;
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(SEED_ORDERS));
      return SEED_ORDERS;
    }
    return JSON.parse(raw) as Order[];
  } catch {
    return SEED_ORDERS;
  }
}

export function saveOrders(orders: Order[]) {
  saveJson(ORDERS_KEY, orders);
}

export function createOrderId() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `#SAJ-${n}`;
}

export function placeOrder(
  customer: CustomerInfo,
  items: CartItem[],
  orderType: OrderType
): Order {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const order: Order = {
    orderId: createOrderId(),
    createdAt: new Date().toISOString(),
    orderType,
    customer,
    items,
    total,
    status: "Pending",
  };
  const prev = loadOrders();
  saveOrders([order, ...prev]);
  return order;
}

export function updateOrderStatus(orderId: string, status: OrderStatus) {
  const next = loadOrders().map((o) =>
    o.orderId === orderId ? { ...o, status } : o
  );
  saveOrders(next);
  return next;
}

export function deleteOrder(orderId: string) {
  const next = loadOrders().filter((o) => o.orderId !== orderId);
  saveOrders(next);
  return next;
}

export function cartTotal(items: CartItem[]) {
  return items.reduce((s, i) => s + i.price * i.qty, 0);
}

export function whatsappOrderMessage(order: Order) {
  const lines = [
    `New Sajjeez Order ${order.orderId}`,
    `Type: ${order.orderType}`,
    `Name: ${order.customer.name}`,
    order.customer.phone ? `Phone: ${order.customer.phone}` : "",
    `Address: ${order.customer.address}`,
    order.customer.notes ? `Notes: ${order.customer.notes}` : "",
    "Items:",
    ...order.items.map(
      (i) =>
        `- ${i.qty}x ${i.name}${i.addons?.length ? ` [+ ${i.addons.join(", ")}]` : ""} — Rs. ${(
          i.price * i.qty
        ).toLocaleString("en-PK")}`
    ),
    `Total: Rs. ${order.total.toLocaleString("en-PK")}`,
  ].filter(Boolean);
  return encodeURIComponent(lines.join("\n"));
}
