import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { tx } from "@/lib/format";
import { buyerSpent, useApp } from "@/lib/store";
import { Button, controlClass, Field, Money, Panel } from "@/components/ui";

export const Route = createFileRoute("/grow")({ component: GrowPage });

const COURSES = [
  { id: "margin", ar: "هامش الربح لصاحب المتجر", en: "Margin for a shop owner", detailAr: "كيف تقرأ العمولة والتوصيل قبل التسعير.", detailEn: "How to read commission and delivery before you price." },
  { id: "photo", ar: "تصوير المنتج بالهاتف", en: "Photographing a product", detailAr: "ضوء النافذة وخلفية واحدة.", detailEn: "Window light and one background." },
  { id: "city", ar: "تشغيل التوصيل في مدينة جديدة", en: "Opening delivery in a new city", detailAr: "المندوبون أولاً، ثم الإعلان.", detailEn: "Couriers first, then promotion." },
];

function GrowPage() {
  const lang = useApp((s) => s.lang);
  const orders = useApp((s) => s.orders);
  const enrolled = useApp((s) => s.enrolled);
  const enroll = useApp((s) => s.enroll);
  const campaigns = useApp((s) => s.campaigns);
  const add = useApp((s) => s.addCampaign);
  const points = Math.floor(buyerSpent(orders) / 1000);
  const [title, setTitle] = useState("");
  const [budget, setBudget] = useState("25000");
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6">
      <div>
        <h1 className="font-display text-3xl font-semibold">{tx(lang, "النمو", "Grow")}</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          {tx(lang, "ولاء، وأكاديمية قصيرة، وإعلان داخل السوق. النقاط تُحسب من مشترياتك المسجّلة.", "Loyalty, a short academy, and an in-market ad. Points come from your recorded purchases.")}
        </p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl bg-navy p-4 text-paper">
          <p className="text-sm text-paper/80">{tx(lang, "نقاط الولاء", "Loyalty points")}</p>
          <p className="mt-2 font-display text-3xl font-semibold tabular-nums">{points}</p>
        </div>
        <div className="rounded-xl border border-line bg-paper p-4">
          <p className="text-sm text-muted">{tx(lang, "دروس مسجّلة", "Lessons joined")}</p>
          <p className="mt-2 font-display text-3xl font-semibold tabular-nums">{enrolled.length}</p>
        </div>
        <div className="rounded-xl border border-line bg-paper p-4">
          <p className="text-sm text-muted">{tx(lang, "رمز الإحالة", "Referral code")}</p>
          <p className="mt-2 font-display text-xl font-semibold">WAD-SUDAN</p>
        </div>
      </div>
      <Panel title={tx(lang, "الأكاديمية", "Academy")}>
        <ul className="space-y-3">
          {COURSES.map((course) => (
            <li key={course.id} className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{tx(lang, course.ar, course.en)}</p>
                <p className="text-sm text-muted">{tx(lang, course.detailAr, course.detailEn)}</p>
              </div>
              <Button
                variant={enrolled.includes(course.id) ? "line" : "primary"}
                onClick={() => {
                  enroll(course.id);
                  toast.success(tx(lang, "سُجّل الدرس في حسابك", "The lesson is on your account"));
                }}
              >
                {enrolled.includes(course.id) ? tx(lang, "مسجّل", "Joined") : tx(lang, "التحق", "Join")}
              </Button>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title={tx(lang, "إعلان داخل السوق", "In-market ad")}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label={tx(lang, "عنوان الحملة", "Campaign title")}>
            <input className={controlClass} value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field label={tx(lang, "الميزانية ج.س", "Budget SDG")}>
            <input className={controlClass} value={budget} onChange={(e) => setBudget(e.target.value)} inputMode="numeric" />
          </Field>
        </div>
        <Button
          className="mt-3"
          onClick={() => {
            const amount = Number(budget);
            if (title.trim().length < 3 || !Number.isFinite(amount) || amount <= 0) return;
            add(title, Math.round(amount));
            setTitle("");
            toast.success(tx(lang, "الحملة بانتظار المراجعة", "Campaign is waiting for review"));
          }}
        >
          {tx(lang, "إرسال الحملة", "Submit campaign")}
        </Button>
        <ul className="mt-4 space-y-2 text-sm">
          {campaigns.map((campaign) => (
            <li key={campaign.id} className="flex justify-between gap-3">
              <span>{campaign.title}</span>
              <span className="text-muted">
                <Money value={campaign.budget} /> · {campaign.status}
              </span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
