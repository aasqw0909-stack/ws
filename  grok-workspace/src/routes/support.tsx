import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { tx } from "@/lib/format";
import { useApp } from "@/lib/store";
import { Button, controlClass, Field, Panel } from "@/components/ui";

export const Route = createFileRoute("/support")({ component: SupportPage });

function SupportPage() {
  const lang = useApp((s) => s.lang);
  const open = useApp((s) => s.openTicket);
  const tickets = useApp((s) => s.tickets);
  const [topic, setTopic] = useState("");
  const [body, setBody] = useState("");
  const faqs = [
    [tx(lang, "متى يظهر متجري؟", "When does my store appear?"), tx(lang, "بعد إرساله للمراجعة واعتماده من الإدارة المركزية.", "After you submit it and central admin approves it.")],
    [tx(lang, "لماذا ينقسم الطلب؟", "Why does an order split?"), tx(lang, "السلة واحدة، وكل متجر يحصل على فاتورة وحالة وتسوية مستقلة.", "The cart is one, and each store gets its own invoice, status, and settlement.")],
    [tx(lang, "هل الدفع مخصوم فعلاً؟", "Is payment actually captured?"), tx(lang, "في هذه النسخة تُسجَّل العملية في الدفتر. الربط مع بوابة مرخّصة خطوة لاحقة.", "This version records the intent on the ledger. A licensed gateway is a later step.")],
  ];
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
      <h1 className="font-display text-3xl font-semibold">{tx(lang, "الدعم", "Support")}</h1>
      <p className="text-sm text-muted">{tx(lang, "الرد الآلي متاح دائماً، والفريق البشري يعمل بنظام مناوبات.", "The automated desk is always on. People reply in shifts.")}</p>
      <div className="space-y-2">
        {faqs.map(([q, a]) => (
          <details key={q} className="rounded-xl border border-line bg-paper px-4 py-3">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-2 text-sm text-muted">{a}</p>
          </details>
        ))}
      </div>
      <Panel title={tx(lang, "تذكرة جديدة", "New ticket")}>
        <div className="space-y-3">
          <Field label={tx(lang, "الموضوع", "Topic")}>
            <input className={controlClass} value={topic} onChange={(e) => setTopic(e.target.value)} />
          </Field>
          <Field label={tx(lang, "التفاصيل", "Details")}>
            <textarea className={controlClass + " h-28 py-2"} value={body} onChange={(e) => setBody(e.target.value)} />
          </Field>
          <Button
            onClick={() => {
              if (topic.trim().length < 3 || body.trim().length < 8) {
                toast.error(tx(lang, "اكتب موضوعاً وتفاصيل.", "Add a topic and some detail."));
                return;
              }
              open(topic, body);
              setTopic("");
              setBody("");
              toast.success(tx(lang, "فُتحت التذكرة", "Ticket opened"));
            }}
          >
            {tx(lang, "إرسال", "Send")}
          </Button>
        </div>
        <ul className="mt-4 space-y-2 text-sm">
          {tickets.map((ticket) => (
            <li key={ticket.id}>
              <span className="font-semibold">{ticket.topic}</span> · {ticket.status}
              {ticket.reply ? <p className="text-muted">{ticket.reply}</p> : null}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
