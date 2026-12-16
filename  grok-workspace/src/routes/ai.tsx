import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { askWad } from "@/lib/ai.functions";
import { tx } from "@/lib/format";
import { orderTotals, useApp } from "@/lib/store";
import { Button, controlClass } from "@/components/ui";

export const Route = createFileRoute("/ai")({ component: AiPage });

type Msg = { role: "user" | "assistant"; text: string };

function AiPage() {
  const lang = useApp((s) => s.lang);
  const orders = useApp((s) => s.orders);
  const store = useApp((s) => s.ownStore);
  const products = useApp((s) => s.ownProducts);
  const sold = useApp((s) => s.sold);
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const gmv = orders.reduce((sum, order) => sum + orderTotals(order).pay, 0);
  const low = products.filter((product) => product.stock - (sold[product.id] ?? 0) <= 3).map((product) => product.nameEn);
  const prompts =
    lang === "ar"
      ? ["ما أول إجراء لمتجري هذا الأسبوع؟", "كيف أقلل إلغاء الطلبات؟", "اشرح فرق التسوية والعمولة."]
      : ["What should my store do first this week?", "How do I cut cancellations?", "Explain settlement versus commission."];

  async function send(message: string) {
    const clean = message.trim();
    if (!clean || pending) return;
    setPending(true);
    setError("");
    setMsgs((list) => [...list, { role: "user", text: clean }]);
    setText("");
    const context = [
      `orders=${orders.length}`,
      `buyer_due_sdg=${gmv}`,
      store ? `store=${store.nameEn} status=${store.status} city=${store.city}` : "store=none",
      `own_products=${products.length}`,
      `low_stock=${low.join(", ") || "none"}`,
    ].join("\n");
    try {
      const result = await askWad({ data: { message: clean, lang, context } });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMsgs((list) => [...list, { role: "assistant", text: result.text }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:grid-cols-[1fr_280px]">
      <div>
        <h1 className="font-display text-3xl font-semibold">WAD AI</h1>
        <p className="mt-2 text-sm text-muted">
          {tx(lang, "مساعد أعمال يقرأ لقطة من طلباتك ومخزونك. لا ينفّذ دفعاً ولا اعتماداً وحده.", "A business aide that reads a snapshot of your orders and stock. It does not move money or approvals on its own.")}
        </p>
        <div className="mt-4 space-y-3">
          {msgs.map((msg, index) => (
            <p key={index} className={"max-w-2xl rounded-lg px-3 py-2 text-sm whitespace-pre-wrap " + (msg.role === "user" ? "ms-auto bg-navy text-paper" : "bg-paper text-ink")}>
              {msg.text}
            </p>
          ))}
          {pending ? <p className="text-sm text-muted">{tx(lang, "يكتب…", "Writing…")}</p> : null}
          {error ? <p className="text-sm text-danger">{error}</p> : null}
        </div>
        <form
          className="mt-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void send(text);
          }}
        >
          <input className={controlClass} value={text} onChange={(e) => setText(e.target.value)} placeholder={tx(lang, "اسأل عن متجرك أو طلباتك", "Ask about your store or orders")} />
          <Button type="submit" disabled={pending}>
            {tx(lang, "إرسال", "Send")}
          </Button>
        </form>
      </div>
      <aside className="space-y-2">
        {prompts.map((prompt) => (
          <button key={prompt} type="button" className="block w-full rounded-lg border border-line bg-paper px-3 py-3 text-start text-sm" onClick={() => void send(prompt)}>
            {prompt}
          </button>
        ))}
      </aside>
    </div>
  );
}
