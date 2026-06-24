import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PRODUCTS, SIZES, FRAMES } from "./data/catalog";
import {
  ADMIN_ORDERS,
  CUSTOMER,
  type AdminOrder,
} from "./data/orders";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "./config";

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  image: string;
  sizeLabel: string;
  frameLabel: string;
  unitPrice: number;
  qty: number;
}

export interface OrderLine {
  title: string;
  image: string;
  sizeLabel: string;
  qty: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  date: string;
  status: string;
  items: OrderLine[];
  total: number;
}

export type Role = "customer" | "admin";

interface StoreValue {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  addToBag: (id: string, sizeKey: string, frameKey: string, qty: number) => void;
  changeQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;

  orders: Order[];
  placeOrder: () => string | null;
  lastOrderId: string | null;
  setLastOrderId: (id: string) => void;

  adminOrders: AdminOrder[];

  role: Role;
  setRole: (r: Role) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

// Seed order history — mirrors the prototype's componentDidMount.
function seedOrders(): Order[] {
  const p9 = PRODUCTS.find((x) => x.id === "p9")!;
  const p5 = PRODUCTS.find((x) => x.id === "p5")!;
  const items: OrderLine[] = [
    { title: p9.title, image: p9.image, sizeLabel: "A3 · Natural oak", qty: 1, unitPrice: 3500 + 1400 + 900 },
    { title: p5.title, image: p5.image, sizeLabel: "A4 · Unframed", qty: 2, unitPrice: 2400 },
  ];
  const total = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  return [{ id: "EDN-10428", date: "12 Jun 2026", status: "Delivered", items, total }];
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(seedOrders);
  const [adminPlaced, setAdminPlaced] = useState<AdminOrder[]>([]);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);
  const [role, setRole] = useState<Role>("customer");

  const subtotal = useMemo(
    () => cart.reduce((s, i) => s + i.unitPrice * i.qty, 0),
    [cart]
  );
  const cartCount = useMemo(
    () => cart.reduce((s, i) => s + i.qty, 0),
    [cart]
  );
  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  function addToBag(id: string, sizeKey: string, frameKey: string, qty: number) {
    const p = PRODUCTS.find((x) => x.id === id)!;
    const s = SIZES.find((x) => x.key === sizeKey)!;
    const fr = FRAMES.find((x) => x.key === frameKey)!;
    const unitPrice = p.price + s.add + fr.add;
    const key = id + "-" + sizeKey + "-" + frameKey;
    setCart((prev) => {
      let found = false;
      const next = prev.map((c) => {
        if (c.key === key) {
          found = true;
          return { ...c, qty: c.qty + qty };
        }
        return c;
      });
      if (!found)
        next.push({
          key,
          productId: id,
          title: p.title,
          image: p.image,
          sizeLabel: s.label,
          frameLabel: fr.label,
          unitPrice,
          qty,
        });
      return next;
    });
  }

  function changeQty(key: string, delta: number) {
    setCart((prev) =>
      prev.map((c) =>
        c.key === key ? { ...c, qty: Math.max(1, c.qty + delta) } : c
      )
    );
  }

  function removeItem(key: string) {
    setCart((prev) => prev.filter((c) => c.key !== key));
  }

  function placeOrder(): string | null {
    if (!cart.length) return null;
    const sub = cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
    const ship = sub >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const id = "EDN-" + (10500 + Math.floor(Math.random() * 900));
    const order: Order = {
      id,
      date: "23 Jun 2026",
      status: "Processing",
      items: cart.map((i) => ({
        title: i.title,
        image: i.image,
        sizeLabel: i.sizeLabel + " · " + i.frameLabel,
        qty: i.qty,
        unitPrice: i.unitPrice,
      })),
      total: sub + ship,
    };
    const adminEntry: AdminOrder = {
      id,
      name: CUSTOMER.name,
      email: CUSTOMER.email,
      date: "23 Jun 2026",
      ts: 9000 + adminPlaced.length + 1,
      status: "Processing",
      items: cart.reduce((s, i) => s + i.qty, 0),
      total: sub + ship,
    };
    setOrders((prev) => [order, ...prev]);
    setAdminPlaced((prev) => [adminEntry, ...prev]);
    setLastOrderId(id);
    setCart([]);
    return id;
  }

  const adminOrders = useMemo(
    () => [...adminPlaced, ...ADMIN_ORDERS].slice().sort((a, b) => b.ts - a.ts),
    [adminPlaced]
  );

  const value: StoreValue = {
    cart,
    cartCount,
    subtotal,
    shipping,
    total,
    addToBag,
    changeQty,
    removeItem,
    orders,
    placeOrder,
    lastOrderId,
    setLastOrderId,
    adminOrders,
    role,
    setRole,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
