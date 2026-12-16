import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { tx } from "@/lib/format";
import { orderTotals, useApp } from "@/lib/store";
import { Button, controlClass, Money, Panel, StatusPill } from "@/components/ui";

export const Route = createFileRoute("/admin")({ component: AdminPage });

function AdminPage() {
  const lang = useApp((s) => s.lang);
  const orders = useApp((s) => s.orders);
  const store = useApp((s) => s.ownStore);
  const review = useApp((s) => s.reviewStore);
  const disputes = useApp((s) => s.disputes);
  const setDispute = useApp((s) => s.setDispute);
  const tickets = useApp((s) => s.tickets);
  const reply = useApp((s) => s.replyTicket);
  const [note, setNote] = useState("");
  const gmv = orders.reduce((sum, order) => sum + orderTotals(order).items, 0);
  const commission = orders.reduce((sum, order) => sum + orderTotals(order).commission, 0);
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">{tx(lang, "الإدارة المركزية", "Central admin")}</h1>
        <p className="mt-1 text-sm text-muted">{tx(lang, "اعتماد المتاجر، والنزاعات، وصورة الإيراد.", "Store approval, disputes, and the revenue picture.")}</p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-line bg-paper p-4">
          <p className="text-sm text-muted">{tx(lang, "الطلبات", "Orders")}</p>
          <p className="mt-1 font-display text-2xl font-semibold tabular-nums">{orders.length}</p>
        </div>
        <div className="rounded-xl border border-line bg-paper p-4">
          <p className="text-sm text-muted">{tx(lang, "مبيعات المنتجات", "Item sales")}</p>
          <p className="mt-1 font-display text-2xl font-semibold"><Money value={gmv} /></p>
        </div>
        <div className="rounded-xl border border-line bg-paper p-4">
          <p className="text-sm text-muted">{tx(lang, "عمولات محتسبة", "Accrued commission")}</p>
          <p className="mt-1 font-display text-2xl font-semibold"><Money value={commission} /></p>
        </div>
      </div>
      <Panel title={tx(lang, "اعتماد المتاجر", "Store approval")}>
        {!store ? (
          <p className="text-sm text-muted">{tx(lang, "لا طلبات منشآت جديدة. أنشئ واحدة من مركز الأعمال.", "No new business applications. Create one from the business center.")}</p>
        ) : (
          <div>
            <p className="font-semibold">{store.nameAr} · {store.nameEn}</p>
            <p className="text-sm text-muted">{store.status} · {store.city} · {store.sector}</p>
            {store.note ? <p className="mt-2 text-sm">{store.note}</p> : null}
            {store.status !== "approved" ? (
              <div className="mt-3 space-y-2">
                <input className={controlClass} value={note} onChange={(e) => setNote(e.target.value)} placeholder={tx(lang, "ملاحظة الرفض إن وُجدت", "Rejection note, if any")} />
                <div className="flex gap-2">
                  <Button onClick={() => review("approved", "")}>{tx(lang, "اعتماد", "Approve")}</Button>
                  <Button variant="line" onClick={() => review("rejected", note || tx(lang, "ناقص مستندات", "Documents missing"))}>
                    {tx(lang, "رفض", "Reject")}
                  </Button>
                </div>
              </div>
            ) : (
              <p className="mt-2 text-sm text-ok">{tx(lang, "معتمد وظاهر في السوق.", "Approved and listed.")}</p>
            )}
          </div>
        )}
      </Panel>
      <Panel title={tx(lang, "الطلبات", "Orders")}>
        <ul className="space-y-2">
          {orders.map((order) => (
            <li key={order.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <Link to="/orders/$id" params={{ id: order.id }} className="font-semibold">
                {order.id}
              </Link>
              <span className="flex flex-wrap gap-2">
                {order.subs.map((sub) => (
                  <StatusPill key={sub.storeId} status={sub.status} />
                ))}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title={tx(lang, "النزاعات", "Disputes")}>
        {disputes.length === 0 ? <p className="text-sm text-muted">{tx(lang, "لا نزاعات.", "No disputes.")}</p> : null}
        <ul className="space-y-3">
          {disputes.map((row) => (
            <li key={row.id} className="text-sm">
              <p>
                {row.id} · {row.orderId} · {row.body}
              </p>
              <div className="mt-2 flex gap-2">
                <Button variant="line" className="h-10" onClick={() => setDispute(row.id, "review")}>
                  {tx(lang, "قيد المراجعة", "In review")}
                </Button>
                <Button className="h-10" onClick={() => setDispute(row.id, "resolved")}>
                  {tx(lang, "حسم", "Resolve")}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title={tx(lang, "تذاكر الدعم", "Support tickets")}>
        {tickets.length === 0 ? <p className="text-sm text-muted">{tx(lang, "لا تذاكر.", "No tickets.")}</p> : null}
        <ul className="space-y-2">
          {tickets.map((ticket) => (
            <li key={ticket.id} className="text-sm">
              <p className="font-semibold">{ticket.topic}</p>
              <p className="text-muted">{ticket.body}</p>
              {ticket.reply ? <p className="mt-1">{ticket.reply}</p> : null}
              {ticket.status === "open" ? (
                <Button className="mt-2 h-10" variant="line" onClick={() => reply(ticket.id)}>
                  {tx(lang, "رد آلي", "Send the desk reply")}
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
