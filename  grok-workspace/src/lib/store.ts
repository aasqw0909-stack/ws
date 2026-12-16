import { create } from "zustand";
import {
  CITIES,
  COMMISSION,
  deliveryFee,
  listProducts,
  listStores,
  type CityId,
  type Kind,
  type Lang,
  type SectorId,
} from "@/lib/catalog";
import { nid } from "@/lib/format";

export type PayMethod = "cod" | "card" | "transfer";
export type Fulfillment = "delivery" | "pickup";
export type ItemStatus = "placed" | "confirmed" | "preparing" | "out" | "delivered" | "cancelled";

export type OrderItem = {
  productId: string;
  nameAr: string;
  nameEn: string;
  price: number;
  qty: number;
  image: string;
};

export type SubOrder = {
  storeId: string;
  storeNameAr: string;
  storeNameEn: string;
  items: OrderItem[];
  deliveryFee: number;
  status: ItemStatus;
  courier: "mine" | null;
};

export type Order = {
  id: string;
  createdAt: string;
  city: CityId;
  address: string;
  phone: string;
  buyer: string;
  payment: PayMethod;
  fulfillment: Fulfillment;
  note: string;
  subs: SubOrder[];
};

export type OwnStore = {
  slug: string;
  nameAr: string;
  nameEn: string;
  sector: SectorId;
  city: CityId;
  aboutAr: string;
  phone: string;
  status: "pending" | "approved" | "rejected";
  note: string;
};

export type OwnProduct = {
  id: string;
  nameAr: string;
  nameEn: string;
  blurbAr: string;
  blurbEn: string;
  price: number;
  stock: number;
  image: string;
  kind: Kind;
};

export type Staffer = { id: string; name: string; roleAr: string; roleEn: string };
export type Ticket = {
  id: string;
  topic: string;
  body: string;
  status: "open" | "replied" | "closed";
  reply: string;
  at: string;
};
export type Dispute = {
  id: string;
  orderId: string;
  body: string;
  status: "open" | "review" | "resolved";
  at: string;
};
export type Notice = { id: string; ar: string; en: string; at: string; read: boolean };
export type Campaign = { id: string; title: string; budget: number; status: "pending" | "live" };

type CheckoutInput = {
  buyer: string;
  phone: string;
  address: string;
  city: CityId;
  payment: PayMethod;
  fulfillment: Fulfillment;
  note: string;
};

type AppState = {
  lang: Lang;
  cityFilter: CityId | "all";
  profile: { name: string; phone: string; address: string; city: CityId };
  cart: { productId: string; qty: number }[];
  orders: Order[];
  ownStore: OwnStore | null;
  ownProducts: OwnProduct[];
  staff: Staffer[];
  tickets: Ticket[];
  disputes: Dispute[];
  notices: Notice[];
  sold: Record<string, number>;
  vehicle: "moto" | "car" | "bike" | "truck";
  enrolled: string[];
  campaigns: Campaign[];
  setLang: (lang: Lang) => void;
  setCityFilter: (city: CityId | "all") => void;
  saveProfile: (profile: AppState["profile"]) => void;
  setVehicle: (vehicle: AppState["vehicle"]) => void;
  addToCart: (productId: string) => "ok" | "stock" | "missing";
  setQty: (productId: string, qty: number) => void;
  placeOrder: (input: CheckoutInput) => { ok: true; id: string } | { ok: false; reason: "empty" | "stock" | "profile" };
  setSubStatus: (orderId: string, storeId: string, status: ItemStatus) => void;
  acceptRun: (orderId: string, storeId: string) => void;
  createStore: (input: Omit<OwnStore, "status" | "note" | "slug"> & { slug?: string }) => void;
  reviewStore: (status: "approved" | "rejected", note: string) => void;
  addProduct: (input: Omit<OwnProduct, "id">) => void;
  adjustStock: (productId: string, delta: number) => void;
  addStaff: (input: Omit<Staffer, "id">) => void;
  openTicket: (topic: string, body: string) => void;
  replyTicket: (id: string) => void;
  openDispute: (orderId: string, body: string) => void;
  setDispute: (id: string, status: Dispute["status"]) => void;
  enroll: (id: string) => void;
  addCampaign: (title: string, budget: number) => void;
  markNotices: () => void;
};

const SEED_AT = "2026-12-16T09:30:00.000Z";

function notice(ar: string, en: string): Notice {
  return { id: nid("N"), ar, en, at: new Date().toISOString(), read: false };
}

function availableOf(stock: number, sold: Record<string, number>, id: string) {
  return Math.max(0, stock - (sold[id] ?? 0));
}

export const useApp = create<AppState>()((set, get) => ({
      lang: "ar",
      cityFilter: "all",
      profile: { name: "", phone: "", address: "", city: "khartoum" },
      cart: [],
      orders: [
        {
          id: "WS-10482",
          createdAt: SEED_AT,
          city: "khartoum",
          address: "الخرطوم، العمارات، شارع 15",
          phone: "0912000000",
          buyer: "ضيف ود شرف",
          payment: "cod",
          fulfillment: "delivery",
          note: "",
          subs: [
            {
              storeId: "matbakh-alnil",
              storeNameAr: "مطبخ النيل",
              storeNameEn: "Nile Kitchen",
              items: [
                {
                  productId: "p-grill",
                  nameAr: "دجاجة مشوية",
                  nameEn: "Grilled chicken",
                  price: 8900,
                  qty: 1,
                  image: "/media/food-1.jpg",
                },
              ],
              deliveryFee: 2500,
              status: "preparing",
              courier: null,
            },
          ],
        },
      ],
      ownStore: null,
      ownProducts: [],
      staff: [],
      tickets: [],
      disputes: [],
      notices: [
        {
          id: "N-SEED",
          ar: "طلب WS-10482 قيد التجهيز في مطبخ النيل.",
          en: "Order WS-10482 is being prepared at Nile Kitchen.",
          at: SEED_AT,
          read: false,
        },
      ],
      sold: { "p-grill": 1 },
      vehicle: "moto",
      enrolled: [],
      campaigns: [],
      setLang: (lang) => set({ lang }),
      setCityFilter: (cityFilter) => set({ cityFilter }),
      saveProfile: (profile) => set({ profile }),
      setVehicle: (vehicle) => set({ vehicle }),
      addToCart: (productId) => {
        const s = get();
        const product = listProducts(s.ownStore, s.ownProducts).find((p) => p.id === productId);
        if (!product) return "missing";
        const inCart = s.cart.find((l) => l.productId === productId)?.qty ?? 0;
        if (inCart + 1 > availableOf(product.stock, s.sold, productId)) return "stock";
        const cart = s.cart.some((l) => l.productId === productId)
          ? s.cart.map((l) => (l.productId === productId ? { ...l, qty: l.qty + 1 } : l))
          : [...s.cart, { productId, qty: 1 }];
        set({ cart });
        return "ok";
      },
      setQty: (productId, qty) => {
        const s = get();
        if (qty <= 0) {
          set({ cart: s.cart.filter((l) => l.productId !== productId) });
          return;
        }
        const product = listProducts(s.ownStore, s.ownProducts).find((p) => p.id === productId);
        const max = product ? availableOf(product.stock, s.sold, productId) : qty;
        set({
          cart: s.cart.map((l) => (l.productId === productId ? { ...l, qty: Math.min(qty, max) } : l)),
        });
      },
      placeOrder: (input) => {
        const s = get();
        if (!input.buyer.trim() || !input.phone.trim() || !input.address.trim()) return { ok: false, reason: "profile" };
        const catalog = listProducts(s.ownStore, s.ownProducts);
        const stores = listStores(s.ownStore);
        const lines = s.cart
          .map((line) => ({ ...line, product: catalog.find((p) => p.id === line.productId) }))
          .filter((line) => line.product);
        if (!lines.length) return { ok: false, reason: "empty" };
        for (const line of lines) {
          if (!line.product) continue;
          if (line.qty > availableOf(line.product.stock, s.sold, line.product.id)) return { ok: false, reason: "stock" };
        }
        const groups = new Map<string, typeof lines>();
        for (const line of lines) {
          const id = line.product!.storeId;
          groups.set(id, [...(groups.get(id) ?? []), line]);
        }
        const subs: SubOrder[] = [];
        for (const [storeId, items] of groups) {
          const store = stores.find((st) => st.id === storeId);
          if (!store) return { ok: false, reason: "empty" };
          subs.push({
            storeId,
            storeNameAr: store.nameAr,
            storeNameEn: store.nameEn,
            items: items.map((line) => ({
              productId: line.product!.id,
              nameAr: line.product!.nameAr,
              nameEn: line.product!.nameEn,
              price: line.product!.price,
              qty: line.qty,
              image: line.product!.image,
            })),
            deliveryFee: deliveryFee(store.city, input.city, input.fulfillment),
            status: "placed",
            courier: null,
          });
        }
        const sold = { ...s.sold };
        for (const sub of subs) {
          for (const item of sub.items) sold[item.productId] = (sold[item.productId] ?? 0) + item.qty;
        }
        const id = nid("WS");
        const order: Order = {
          id,
          createdAt: new Date().toISOString(),
          city: input.city,
          address: input.address.trim(),
          phone: input.phone.trim(),
          buyer: input.buyer.trim(),
          payment: input.payment,
          fulfillment: input.fulfillment,
          note: input.note.trim(),
          subs,
        };
        set({
          orders: [order, ...s.orders],
          cart: [],
          sold,
          profile: { name: order.buyer, phone: order.phone, address: order.address, city: order.city },
          notices: [notice(`سُجّل الطلب ${id} وقُسّم على المتاجر.`, `Order ${id} was recorded and split by store.`), ...s.notices].slice(0, 40),
        });
        return { ok: true, id };
      },
      setSubStatus: (orderId, storeId, status) => {
        const s = get();
        let sold = s.sold;
        const orders = s.orders.map((order) => {
          if (order.id !== orderId) return order;
          return {
            ...order,
            subs: order.subs.map((sub) => {
              if (sub.storeId !== storeId) return sub;
              if (status === "cancelled" && sub.status !== "cancelled") {
                const next = { ...sold };
                for (const item of sub.items) next[item.productId] = Math.max(0, (next[item.productId] ?? 0) - item.qty);
                sold = next;
              }
              return { ...sub, status, courier: status === "out" ? (sub.courier ?? "mine") : sub.courier };
            }),
          };
        });
        set({
          orders,
          sold,
          notices: [notice(`تحدّثت حالة طلب ${orderId}.`, `Order ${orderId} changed status.`), ...s.notices].slice(0, 40),
        });
      },
      acceptRun: (orderId, storeId) => {
        const s = get();
        set({
          orders: s.orders.map((order) =>
            order.id !== orderId
              ? order
              : {
                  ...order,
                  subs: order.subs.map((sub) =>
                    sub.storeId === storeId ? { ...sub, status: "out", courier: "mine" } : sub,
                  ),
                },
          ),
          notices: [notice(`استلمت توصيل ${orderId}.`, `You took delivery ${orderId}.`), ...s.notices].slice(0, 40),
        });
      },
      createStore: (input) => {
        const fromEn = input.nameEn
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "")
          .slice(0, 24);
        let slug = fromEn || `shop-${Math.random().toString(36).slice(2, 6)}`;
        if (listStores(null).some((st) => st.id === slug)) slug = `${slug}-2`;
        set({
          ownStore: { ...input, slug, status: "pending", note: "" },
          notices: [
            notice("أُرسل متجرك للمراجعة ولن يظهر قبل الاعتماد.", "Your store was sent for review and stays hidden until approved."),
            ...get().notices,
          ].slice(0, 40),
        });
      },
      reviewStore: (status, note) => {
        const store = get().ownStore;
        if (!store) return;
        set({
          ownStore: { ...store, status, note },
          notices: [
            notice(
              status === "approved" ? "اعتُمد متجرك وظهر في السوق." : "رُفض المتجر. راجع الملاحظة ثم أعد التقديم.",
              status === "approved" ? "Your store is approved and listed." : "The store was rejected. Read the note and resubmit.",
            ),
            ...get().notices,
          ].slice(0, 40),
        });
      },
      addProduct: (input) => {
        const product: OwnProduct = { ...input, id: nid("P") };
        set({ ownProducts: [product, ...get().ownProducts] });
      },
      adjustStock: (productId, delta) => {
        set({
          ownProducts: get().ownProducts.map((p) =>
            p.id === productId ? { ...p, stock: Math.max(0, p.stock + delta) } : p,
          ),
        });
      },
      addStaff: (input) => set({ staff: [...get().staff, { ...input, id: nid("E") }] }),
      openTicket: (topic, body) => {
        const ticket: Ticket = {
          id: nid("T"),
          topic: topic.trim(),
          body: body.trim(),
          status: "open",
          reply: "",
          at: new Date().toISOString(),
        };
        set({ tickets: [ticket, ...get().tickets] });
      },
      replyTicket: (id) => {
        const lang = get().lang;
        const reply =
          lang === "ar"
            ? "استلمنا طلبك. فريق المناوبة يرد خلال ساعات العمل، والرد الآلي يبقى متاحاً."
            : "We have the request. The shift team replies in working hours; the automated desk stays open.";
        set({
          tickets: get().tickets.map((t) => (t.id === id ? { ...t, status: "replied", reply } : t)),
        });
      },
      openDispute: (orderId, body) => {
        const row: Dispute = {
          id: nid("D"),
          orderId,
          body: body.trim(),
          status: "open",
          at: new Date().toISOString(),
        };
        set({ disputes: [row, ...get().disputes] });
      },
      setDispute: (id, status) => {
        set({ disputes: get().disputes.map((d) => (d.id === id ? { ...d, status } : d)) });
      },
      enroll: (id) => {
        const enrolled = get().enrolled;
        if (enrolled.includes(id)) return;
        set({ enrolled: [...enrolled, id] });
      },
      addCampaign: (title, budget) => {
        set({
          campaigns: [{ id: nid("AD"), title: title.trim(), budget, status: "pending" }, ...get().campaigns],
        });
      },
      markNotices: () => set({ notices: get().notices.map((n) => ({ ...n, read: true })) }),
    }),
);

const STORAGE_KEY = "wad-sharaf-cloud";

function partialState(state: AppState) {
  return {
    lang: state.lang,
    cityFilter: state.cityFilter,
    profile: state.profile,
    cart: state.cart,
    orders: state.orders,
    ownStore: state.ownStore,
    ownProducts: state.ownProducts,
    staff: state.staff,
    tickets: state.tickets,
    disputes: state.disputes,
    notices: state.notices,
    sold: state.sold,
    vehicle: state.vehicle,
    enrolled: state.enrolled,
    campaigns: state.campaigns,
  };
}

let hydrated = false;

export function hydrateApp() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { state?: Partial<AppState> } | Partial<AppState>;
      const saved = parsed && typeof parsed === "object" && "state" in parsed ? parsed.state : parsed;
      if (saved && typeof saved === "object") useApp.setState(saved);
    }
  } catch {
    /* keep defaults */
  }
  useApp.subscribe((state) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(partialState(state)));
  });
}

export function orderTotals(order: Order) {
  const items = order.subs
    .filter((s) => s.status !== "cancelled")
    .reduce((sum, sub) => sum + sub.items.reduce((a, item) => a + item.price * item.qty, 0), 0);
  const delivery = order.subs.filter((s) => s.status !== "cancelled").reduce((sum, sub) => sum + sub.deliveryFee, 0);
  const commission = Math.round(items * COMMISSION);
  return { items, delivery, commission, pay: items + delivery };
}

export function buyerSpent(orders: Order[]) {
  return orders.reduce((sum, order) => sum + orderTotals(order).pay, 0);
}

export { CITIES };
