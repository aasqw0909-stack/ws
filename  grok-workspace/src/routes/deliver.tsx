import { createFileRoute, Link } from "@tanstack/react-router";
import { tx } from "@/lib/format";
import { useApp, type ItemStatus } from "@/lib/store";
import { Button, Money, StatusPill } from "@/components/ui";

export const Route = createFileRoute("/deliver")({ component: DeliverPage });

const VEHICLES = [
  ["moto", "دراجة نارية", "Motorcycle"],
  ["car", "سيارة", "Car"],
  ["bike", "دراجة هوائية", "Bicycle"],
  ["truck", "شاحنة", "Truck"],
] as const;

function DeliverPage() {
  const lang = useApp((s) => s.lang);
  const orders = useApp((s) => s.orders);
  const vehicle = useApp((s) => s.vehicle);
  const setVehicle = useApp((s) => s.setVehicle);
  const accept = useApp((s) => s.acceptRun);
  const setStatus = useApp((s) => s.setSubStatus);
  const jobs = orders.flatMap((order) =>
    order.subs
      .filter((sub) => sub.status !== "delivered" && sub.status !== "cancelled")
      .map((sub) => ({ order, sub })),
  );
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="font-display text-3xl font-semibold">{tx(lang, "شبكة التوصيل", "Delivery network")}</h1>
          <p className="mt-2 max-w-xl text-sm text-muted">
            {tx(
              lang,
              "لا اشتراك على المندوب. الدخل عمولة عن كل عملية. التوزيع يراعي المدينة والمركبة، والتفعيل يتم مدينة بمدينة.",
              "No courier subscription. Income is a commission per drop. Dispatch weighs city and vehicle, and cities switch on one by one.",
            )}
          </p>
        </div>
        <img src="/media/courier.jpg" alt="" className="aspect-[3/2] w-full rounded-xl object-cover" />
      </div>
      <div className="mt-6 flex gap-2 overflow-x-auto">
        {VEHICLES.map(([id, ar, en]) => (
          <button
            key={id}
            type="button"
            onClick={() => setVehicle(id)}
            className={"h-11 shrink-0 rounded-full px-4 text-sm font-semibold " + (vehicle === id ? "bg-navy text-paper" : "bg-paper text-ink")}
          >
            {tx(lang, ar, en)}
          </button>
        ))}
      </div>
      <h2 className="mt-8 font-display text-xl font-semibold">{tx(lang, "لوحة التوزيع", "Dispatch board")}</h2>
      {jobs.length === 0 ? (
        <p className="mt-3 text-sm text-muted">{tx(lang, "لا مهام مفتوحة.", "No open jobs.")}</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {jobs.map(({ order, sub }) => {
            const next = nextStatus(sub.status, order.fulfillment === "pickup");
            const fee = sub.deliveryFee;
            const courierCut = Math.round(fee * 0.7);
            return (
              <li key={order.id + sub.storeId} className="rounded-xl border border-line bg-paper p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <Link to="/orders/$id" params={{ id: order.id }} className="font-semibold">
                      {order.id}
                    </Link>
                    <p className="text-sm text-muted">
                      {lang === "ar" ? sub.storeNameAr : sub.storeNameEn} · {order.address}
                    </p>
                  </div>
                  <StatusPill status={sub.status} />
                </div>
                <p className="mt-2 text-sm">
                  {tx(lang, "أجر المندوب", "Courier share")} <Money value={order.fulfillment === "pickup" ? 0 : courierCut} />
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {order.fulfillment === "delivery" && (sub.status === "preparing" || sub.status === "confirmed") && sub.courier !== "mine" ? (
                    <Button onClick={() => accept(order.id, sub.storeId)}>{tx(lang, "استلام المهمة", "Take the run")}</Button>
                  ) : null}
                  {next ? (
                    <Button variant="line" onClick={() => setStatus(order.id, sub.storeId, next)}>
                      {tx(lang, "تقديم الحالة", "Advance")}
                    </Button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function nextStatus(status: ItemStatus, pickup: boolean): ItemStatus | null {
  if (status === "placed") return "confirmed";
  if (status === "confirmed") return "preparing";
  if (status === "preparing") return pickup ? "delivered" : "out";
  if (status === "out") return "delivered";
  return null;
}
