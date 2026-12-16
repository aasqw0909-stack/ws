import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { CITIES, SECTORS, type CityId, type Kind, type SectorId } from "@/lib/catalog";
import { tx } from "@/lib/format";
import { useApp, type ItemStatus } from "@/lib/store";
import { Button, controlClass, Field, Money, Panel, StatusPill } from "@/components/ui";
import { SalesChart } from "@/components/sales-chart";

const TABS = ["overview", "products", "orders", "stock", "finance", "team"] as const;
type Tab = (typeof TABS)[number];

export const Route = createFileRoute("/manage")({
  validateSearch: (search: Record<string, unknown>): { tab: Tab } => {
    const tab = search.tab;
    return { tab: TABS.includes(tab as Tab) ? (tab as Tab) : "overview" };
  },
  component: ManagePage,
});

function ManagePage() {
  const { tab } = Route.useSearch();
  const lang = useApp((s) => s.lang);
  const store = useApp((s) => s.ownStore);
  const labels: Record<Tab, [string, string]> = {
    overview: ["نظرة", "Overview"],
    products: ["المنتجات", "Products"],
    orders: ["الطلبات", "Orders"],
    stock: ["المخزون", "Stock"],
    finance: ["المالية", "Finance"],
    team: ["الفريق", "Team"],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="font-display text-3xl font-semibold">{tx(lang, "مركز الأعمال", "Business center")}</h1>
      <p className="mt-1 text-sm text-muted">{tx(lang, "بيانات منشأتك معزولة عن المنشآت الأخرى.", "Your business data stays separate from other firms.")}</p>
      <div className="mt-4 flex gap-2 overflow-x-auto">
        {TABS.map((item) => (
          <Link
            key={item}
            to="/manage"
            search={{ tab: item }}
            className={"inline-flex h-11 shrink-0 items-center rounded-full px-4 text-sm font-semibold " + (tab === item ? "bg-navy text-paper" : "bg-paper text-ink")}
          >
            {tx(lang, labels[item][0], labels[item][1])}
          </Link>
        ))}
      </div>
      <div className="mt-6">
        {!store || store.status === "rejected" ? <OpenStore /> : null}
        {store?.status === "pending" ? (
          <Panel title={tx(lang, "بانتظار الاعتماد", "Waiting for approval")}>
            <p className="text-sm text-muted">{tx(lang, "المتجر لا يظهر في السوق قبل موافقة الإدارة المركزية.", "The store stays hidden until central admin approves it.")}</p>
            <Link to="/admin" className="mt-3 inline-block text-sm font-semibold text-navy">
              {tx(lang, "افتح لوحة الاعتماد", "Open the approval desk")}
            </Link>
          </Panel>
        ) : null}
        {store?.status === "approved" && tab === "overview" ? <Overview /> : null}
        {store && tab === "products" ? <Products /> : null}
        {store?.status === "approved" && tab === "orders" ? <Orders /> : null}
        {store && tab === "stock" ? <Stock /> : null}
        {store?.status === "approved" && tab === "finance" ? <Finance /> : null}
        {store && tab === "team" ? <Team /> : null}
      </div>
    </div>
  );
}

function OpenStore() {
  const lang = useApp((s) => s.lang);
  const create = useApp((s) => s.createStore);
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [sector, setSector] = useState<SectorId>("food");
  const [city, setCity] = useState<CityId>("khartoum");
  const [aboutAr, setAboutAr] = useState("");
  const [phone, setPhone] = useState("");
  return (
    <Panel title={tx(lang, "إنشاء منشأة", "Create a business")}>
      <div className="grid gap-3 md:grid-cols-2">
        <Field label={tx(lang, "الاسم بالعربية", "Arabic name")}>
          <input className={controlClass} value={nameAr} onChange={(e) => setNameAr(e.target.value)} />
        </Field>
        <Field label={tx(lang, "الاسم بالإنجليزية", "English name")}>
          <input className={controlClass} value={nameEn} onChange={(e) => setNameEn(e.target.value)} />
        </Field>
        <Field label={tx(lang, "القطاع", "Sector")}>
          <select className={controlClass} value={sector} onChange={(e) => setSector(e.target.value as SectorId)}>
            {SECTORS.map((item) => (
              <option key={item.id} value={item.id}>
                {tx(lang, item.ar, item.en)}
              </option>
            ))}
          </select>
        </Field>
        <Field label={tx(lang, "المدينة", "City")}>
          <select className={controlClass} value={city} onChange={(e) => setCity(e.target.value as CityId)}>
            {CITIES.map((item) => (
              <option key={item.id} value={item.id}>
                {tx(lang, item.ar, item.en)}
              </option>
            ))}
          </select>
        </Field>
        <Field label={tx(lang, "نبذة", "About")}>
          <input className={controlClass} value={aboutAr} onChange={(e) => setAboutAr(e.target.value)} />
        </Field>
        <Field label={tx(lang, "جوال المنشأة", "Business phone")}>
          <input className={controlClass} value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Field>
      </div>
      <Button
        className="mt-4"
        onClick={() => {
          if (nameAr.trim().length < 2 || nameEn.trim().length < 2) {
            toast.error(tx(lang, "اكتب الاسم باللغتين.", "Enter the name in both languages."));
            return;
          }
          create({ nameAr: nameAr.trim(), nameEn: nameEn.trim(), sector, city, aboutAr: aboutAr.trim(), phone: phone.trim() });
          toast.success(tx(lang, "أُرسل للمراجعة", "Sent for review"));
        }}
      >
        {tx(lang, "إرسال للمراجعة", "Submit for review")}
      </Button>
    </Panel>
  );
}

function useStoreOrders() {
  const store = useApp((s) => s.ownStore);
  const orders = useApp((s) => s.orders);
  if (!store) return [];
  return orders.flatMap((order) =>
    order.subs
      .filter((sub) => sub.storeId === store.slug)
      .map((sub) => ({ order, sub })),
  );
}

function Overview() {
  const lang = useApp((s) => s.lang);
  const rows = useStoreOrders();
  const gross = rows.reduce((sum, row) => sum + row.sub.items.reduce((a, item) => a + item.price * item.qty, 0), 0);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <Stat label={tx(lang, "طلبات المنشأة", "Business orders")} value={String(rows.length)} />
      <Stat label={tx(lang, "مبيعات المنتجات", "Product sales")} value={<Money value={gross} />} />
      <Stat label={tx(lang, "بانتظار الحركة", "Still open")} value={String(rows.filter((row) => row.sub.status !== "delivered" && row.sub.status !== "cancelled").length)} />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-paper p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 font-display text-2xl font-semibold tabular-nums">{value}</p>
    </div>
  );
}

function Products() {
  const lang = useApp((s) => s.lang);
  const add = useApp((s) => s.addProduct);
  const products = useApp((s) => s.ownProducts);
  const store = useApp((s) => s.ownStore);
  const [nameAr, setNameAr] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [price, setPrice] = useState("10000");
  const [stock, setStock] = useState("10");
  const [kind, setKind] = useState<Kind>("physical");
  const image = SECTORS.find((item) => item.id === store?.sector)?.image ?? "/media/food-1.jpg";
  return (
    <div className="space-y-4">
      <Panel title={tx(lang, "منتج جديد", "New product")}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label={tx(lang, "الاسم بالعربية", "Arabic name")}>
            <input className={controlClass} value={nameAr} onChange={(e) => setNameAr(e.target.value)} />
          </Field>
          <Field label={tx(lang, "الاسم بالإنجليزية", "English name")}>
            <input className={controlClass} value={nameEn} onChange={(e) => setNameEn(e.target.value)} />
          </Field>
          <Field label={tx(lang, "السعر ج.س", "Price SDG")}>
            <input className={controlClass} value={price} onChange={(e) => setPrice(e.target.value)} inputMode="numeric" />
          </Field>
          <Field label={tx(lang, "المخزون", "Stock")}>
            <input className={controlClass} value={stock} onChange={(e) => setStock(e.target.value)} inputMode="numeric" />
          </Field>
          <Field label={tx(lang, "النوع", "Kind")}>
            <select className={controlClass} value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
              <option value="physical">{tx(lang, "منتج", "Product")}</option>
              <option value="service">{tx(lang, "خدمة", "Service")}</option>
              <option value="digital">{tx(lang, "رقمي", "Digital")}</option>
            </select>
          </Field>
        </div>
        <Button
          className="mt-4"
          onClick={() => {
            const amount = Number(price);
            const qty = Number(stock);
            if (!nameAr.trim() || !Number.isFinite(amount) || amount <= 0 || !Number.isFinite(qty)) {
              toast.error(tx(lang, "راجع الاسم والسعر.", "Check the name and price."));
              return;
            }
            add({
              nameAr: nameAr.trim(),
              nameEn: nameEn.trim() || nameAr.trim(),
              blurbAr: nameAr.trim(),
              blurbEn: nameEn.trim() || nameAr.trim(),
              price: Math.round(amount),
              stock: Math.max(0, Math.round(qty)),
              image,
              kind,
            });
            setNameAr("");
            setNameEn("");
            toast.success(tx(lang, "أُضيف المنتج", "Product added"));
          }}
        >
          {tx(lang, "حفظ", "Save")}
        </Button>
      </Panel>
      <ul className="space-y-2">
        {products.map((product) => (
          <li key={product.id} className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3">
            <span>{lang === "ar" ? product.nameAr : product.nameEn}</span>
            <Money value={product.price} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Orders() {
  const lang = useApp((s) => s.lang);
  const rows = useStoreOrders();
  const setStatus = useApp((s) => s.setSubStatus);
  if (!rows.length) return <Panel title={tx(lang, "لا طلبات لمتجرك", "No orders for your store")}>{null}</Panel>;
  return (
    <ul className="space-y-3">
      {rows.map(({ order, sub }) => (
        <li key={order.id + sub.storeId} className="rounded-xl border border-line bg-paper p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link to="/orders/$id" params={{ id: order.id }} className="font-semibold">
              {order.id}
            </Link>
            <StatusPill status={sub.status} />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <NextButtons
              status={sub.status}
              pickup={order.fulfillment === "pickup"}
              onPick={(status) => setStatus(order.id, sub.storeId, status)}
              lang={lang}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function NextButtons({
  status,
  pickup,
  onPick,
  lang,
}: {
  status: ItemStatus;
  pickup: boolean;
  onPick: (status: ItemStatus) => void;
  lang: "ar" | "en";
}) {
  const next: ItemStatus | null =
    status === "placed" ? "confirmed" : status === "confirmed" ? "preparing" : status === "preparing" ? (pickup ? "delivered" : "out") : status === "out" ? "delivered" : null;
  if (!next && status !== "placed" && status !== "confirmed") return null;
  return (
    <>
      {next ? (
        <Button onClick={() => onPick(next)}>{tx(lang, "الخطوة التالية", "Next step")}</Button>
      ) : null}
      {status === "placed" || status === "confirmed" ? (
        <Button variant="line" onClick={() => onPick("cancelled")}>
          {tx(lang, "إلغاء", "Cancel")}
        </Button>
      ) : null}
    </>
  );
}

function Stock() {
  const lang = useApp((s) => s.lang);
  const products = useApp((s) => s.ownProducts);
  const sold = useApp((s) => s.sold);
  const adjust = useApp((s) => s.adjustStock);
  if (!products.length) return <Panel title={tx(lang, "لا منتجات", "No products")}>{tx(lang, "أضف منتجاً أولاً.", "Add a product first.")}</Panel>;
  return (
    <ul className="space-y-2">
      {products.map((product) => {
        const left = Math.max(0, product.stock - (sold[product.id] ?? 0));
        return (
          <li key={product.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-3">
            <div>
              <p className="font-medium">{lang === "ar" ? product.nameAr : product.nameEn}</p>
              <p className="text-sm text-muted tabular-nums">{tx(lang, `المتوفر ${left}`, `Available ${left}`)}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="line" className="h-10 w-10 px-0" onClick={() => adjust(product.id, -1)}>
                −
              </Button>
              <Button variant="line" className="h-10 w-10 px-0" onClick={() => adjust(product.id, 1)}>
                +
              </Button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Finance() {
  const lang = useApp((s) => s.lang);
  const rows = useStoreOrders().filter((row) => row.sub.status !== "cancelled");
  const gross = rows.reduce((sum, row) => sum + row.sub.items.reduce((a, item) => a + item.price * item.qty, 0), 0);
  const commission = Math.round(gross * 0.08);
  const byDay = new Map<string, number>();
  for (const row of rows) {
    const day = row.order.createdAt.slice(5, 10);
    const value = row.sub.items.reduce((a, item) => a + item.price * item.qty, 0);
    byDay.set(day, (byDay.get(day) ?? 0) + value);
  }
  const data = [...byDay.entries()].map(([day, value]) => ({ day, value }));
  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        <Stat label={tx(lang, "إجمالي المنتجات", "Gross items")} value={<Money value={gross} />} />
        <Stat label={tx(lang, "عمولة 8%", "8% commission")} value={<Money value={commission} />} />
        <Stat label={tx(lang, "صافي المتجر", "Store net")} value={<Money value={gross - commission} />} />
      </div>
      <Panel title={tx(lang, "المبيعات حسب اليوم", "Sales by day")}>
        {data.length ? <SalesChart data={data} /> : <p className="text-sm text-muted">{tx(lang, "لا قيود بعد.", "No entries yet.")}</p>}
        <p className="mt-3 text-xs text-muted">{tx(lang, "رسوم التوصيل تُحسب للمنصة أو المندوب، لا تدخل في صافي المتجر.", "Delivery fees sit with the platform or courier, not store net.")}</p>
      </Panel>
    </div>
  );
}

function Team() {
  const lang = useApp((s) => s.lang);
  const staff = useApp((s) => s.staff);
  const add = useApp((s) => s.addStaff);
  const [name, setName] = useState("");
  const [roleAr, setRoleAr] = useState("أمين صندوق");
  const [roleEn, setRoleEn] = useState("Cashier");
  return (
    <Panel title={tx(lang, "الموظفون", "Staff")}>
      <div className="grid gap-3 md:grid-cols-3">
        <Field label={tx(lang, "الاسم", "Name")}>
          <input className={controlClass} value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label={tx(lang, "الدور بالعربية", "Role in Arabic")}>
          <input className={controlClass} value={roleAr} onChange={(e) => setRoleAr(e.target.value)} />
        </Field>
        <Field label={tx(lang, "الدور بالإنجليزية", "Role in English")}>
          <input className={controlClass} value={roleEn} onChange={(e) => setRoleEn(e.target.value)} />
        </Field>
      </div>
      <Button
        className="mt-3"
        onClick={() => {
          if (name.trim().length < 2) return;
          add({ name: name.trim(), roleAr, roleEn });
          setName("");
        }}
      >
        {tx(lang, "إضافة", "Add")}
      </Button>
      <ul className="mt-4 space-y-2">
        {staff.map((person) => (
          <li key={person.id} className="flex justify-between text-sm">
            <span>{person.name}</span>
            <span className="text-muted">{tx(lang, person.roleAr, person.roleEn)}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
