import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { cityName } from "@/lib/catalog";
import { tx } from "@/lib/format";
import { orderTotals, useApp } from "@/lib/store";
import { Button, controlClass, Empty, Money, StatusPill } from "@/components/ui";

export const Route = createFileRoute("/orders/$id")({ component: OrderPage });

const STEPS = ["placed", "confirmed", "preparing", "out", "delivered"] as const;

function OrderPage() {
  const { id } = Route.useParams();
  const lang = useApp((s) => s.lang);
  const order = useApp((s) => s.orders.find((item) => item.id === id));
  const openDispute = useApp((s) => s.openDispute);
  const disputes = useApp((s) => s.disputes);
  const [body, setBody] = useState("");
  if (!order) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Empty title={tx(lang, "الطلب غير موجود", "Order not found")} body={tx(lang, "تحقق من الرقم أو ارجع إلى القائمة.", "Check the number or return to the list.")} />
      </div>
    );
  }
  const totals = orderTotals(order);
  const pay = {
    cod: tx(lang, "الدفع عند الاستلام", "Cash on delivery"),
    card: tx(lang, "دفع إلكتروني مسجّل", "Recorded electronic payment"),
    transfer: tx(lang, "تحويل مصرفي مسجّل", "Recorded bank transfer"),
  }[order.payment];
  const mine = disputes.filter((row) => row.orderId === order.id);
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <p className="text-sm text-muted">{tx(lang, "طلب", "Order")}</p>
      <h1 className="font-display text-3xl font-semibold tabular-nums">{order.id}</h1>
      <p className="mt-2 text-sm text-muted">
        {order.buyer} · {order.phone} · {cityName(order.city, lang)} · {order.address}
      </p>
      <p className="mt-1 text-sm">{pay} · {order.fulfillment === "pickup" ? tx(lang, "استلام", "Pickup") : tx(lang, "توصيل", "Delivery")}</p>
      <div className="mt-6 space-y-4">
        {order.subs.map((sub) => (
          <section key={sub.storeId} className="rounded-xl border border-line bg-paper p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">{lang === "ar" ? sub.storeNameAr : sub.storeNameEn}</h2>
              <StatusPill status={sub.status} />
            </div>
            <ol className="mt-3 flex flex-wrap gap-2">
              {(order.fulfillment === "pickup" ? STEPS.filter((step) => step !== "out") : STEPS).map((step) => (
                <li key={step} className={step === sub.status ? "" : "opacity-50"}>
                  <StatusPill status={step} />
                </li>
              ))}
            </ol>
            <ul className="mt-3 space-y-2">
              {sub.items.map((item) => (
                <li key={item.productId} className="flex items-center gap-3 text-sm">
                  <img src={item.image} alt="" className="size-12 rounded-md object-cover" />
                  <span className="flex-1">{lang === "ar" ? item.nameAr : item.nameEn}</span>
                  <span className="tabular-nums">×{item.qty}</span>
                  <Money value={item.price * item.qty} />
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-muted">
              {tx(lang, "توصيل هذا المتجر", "This store's delivery")} <Money value={sub.deliveryFee} />
            </p>
          </section>
        ))}
      </div>
      <p className="mt-4 flex justify-between font-semibold">
        <span>{tx(lang, "المطلوب", "Due")}</span>
        <Money value={totals.pay} />
      </p>
      <p className="text-xs text-muted">
        {tx(lang, `عمولة المنصة المحتسبة ${totals.commission.toLocaleString("en-US")} ج.س لا تُخصم من المشتري.`, `Platform commission of SDG ${totals.commission.toLocaleString("en-US")} is not charged to the buyer.`)}
      </p>
      <section className="mt-6 rounded-xl border border-line bg-paper p-4">
        <h2 className="font-semibold">{tx(lang, "شكوى على هذا الطلب", "Dispute this order")}</h2>
        {mine.length ? (
          <ul className="mt-2 space-y-1 text-sm">
            {mine.map((row) => (
              <li key={row.id}>
                {row.id} · {row.status} · {row.body}
              </li>
            ))}
          </ul>
        ) : null}
        <textarea className={controlClass + " mt-3 h-24 py-2"} value={body} onChange={(e) => setBody(e.target.value)} />
        <Button
          className="mt-3"
          variant="line"
          onClick={() => {
            if (body.trim().length < 8) {
              toast.error(tx(lang, "اكتب وصفاً أوضح.", "Write a clearer note."));
              return;
            }
            openDispute(order.id, body);
            setBody("");
            toast.success(tx(lang, "سُجّلت الشكوى", "Dispute filed"));
          }}
        >
          {tx(lang, "إرسال", "Send")}
        </Button>
      </section>
      <Link to="/deliver" className="mt-4 inline-block text-sm font-semibold text-navy">
        {tx(lang, "لوحة التوصيل لتحريك الحالة", "Open dispatch to move the status")}
      </Link>
    </div>
  );
}
