import { createFileRoute, Link } from "@tanstack/react-router";
import { tx } from "@/lib/format";
import { orderTotals, useApp } from "@/lib/store";
import { Button, Empty, Money, StatusPill } from "@/components/ui";

export const Route = createFileRoute("/orders/")({ component: OrdersPage });

function OrdersPage() {
  const lang = useApp((s) => s.lang);
  const orders = useApp((s) => s.orders);
  if (!orders.length) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Empty
          title={tx(lang, "لا طلبات بعد", "No orders yet")}
          body={tx(lang, "أول طلب يظهر هنا مع حالة كل متجر.", "Your first order shows here, with a status for each store.")}
          action={
            <Link to="/">
              <Button>{tx(lang, "إلى السوق", "To the market")}</Button>
            </Link>
          }
        />
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="font-display text-3xl font-semibold">{tx(lang, "طلباتي", "My orders")}</h1>
      <ul className="mt-4 space-y-3">
        {orders.map((order) => {
          const totals = orderTotals(order);
          return (
            <li key={order.id}>
              <Link to="/orders/$id" params={{ id: order.id }} className="block rounded-xl border border-line bg-paper p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold tabular-nums">{order.id}</p>
                  <Money value={totals.pay} />
                </div>
                <p className="mt-1 text-sm text-muted">{order.createdAt.slice(0, 16).replace("T", " ")}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {order.subs.map((sub) => (
                    <span key={sub.storeId} className="inline-flex items-center gap-2 text-sm">
                      {lang === "ar" ? sub.storeNameAr : sub.storeNameEn}
                      <StatusPill status={sub.status} />
                    </span>
                  ))}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
