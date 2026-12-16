import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { CITIES, type CityId } from "@/lib/catalog";
import { tx } from "@/lib/format";
import { useApp, type Fulfillment, type PayMethod } from "@/lib/store";
import { Button, controlClass, Field } from "@/components/ui";

export const Route = createFileRoute("/checkout")({ component: CheckoutPage });

function CheckoutPage() {
  const lang = useApp((s) => s.lang);
  const profile = useApp((s) => s.profile);
  const place = useApp((s) => s.placeOrder);
  const navigate = useNavigate();
  const [buyer, setBuyer] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [city, setCity] = useState<CityId>(profile.city);
  const [payment, setPayment] = useState<PayMethod>("cod");
  const [fulfillment, setFulfillment] = useState<Fulfillment>("delivery");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function submit() {
    const result = place({ buyer, phone, address, city, payment, fulfillment, note });
    if (!result.ok) {
      const text = {
        profile: tx(lang, "الاسم والجوال والعنوان مطلوبة.", "Name, phone, and address are required."),
        empty: tx(lang, "السلة فارغة.", "The cart is empty."),
        stock: tx(lang, "كمية أحد المنتجات لم تعد متاحة.", "One item is no longer available."),
      }[result.reason];
      setError(text);
      toast.error(text);
      return;
    }
    toast.success(tx(lang, "سُجّل الطلب", "Order recorded"));
    void navigate({ to: "/orders/$id", params: { id: result.id } });
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <h1 className="font-display text-3xl font-semibold">{tx(lang, "إتمام الطلب", "Checkout")}</h1>
      <p className="mt-2 text-sm text-muted">
        {tx(
          lang,
          "تُسجَّل العملية في دفتر المنصة وتُقسَّم إلى طلبات فرعية. التحصيل الحي يُربط لاحقاً ببوابة دفع مرخّصة.",
          "The charge is recorded on the platform ledger and split into sub-orders. A licensed gateway connects later.",
        )}
      </p>
      <div className="mt-6 space-y-4 rounded-xl border border-line bg-paper p-4">
        <Field label={tx(lang, "الاسم", "Name")}>
          <input className={controlClass} value={buyer} onChange={(e) => setBuyer(e.target.value)} />
        </Field>
        <Field label={tx(lang, "الجوال", "Phone")}>
          <input className={controlClass} value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" />
        </Field>
        <Field label={tx(lang, "العنوان", "Address")}>
          <input className={controlClass} value={address} onChange={(e) => setAddress(e.target.value)} />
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
        <fieldset>
          <legend className="text-sm font-medium">{tx(lang, "الاستلام", "Fulfillment")}</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(
              [
                ["delivery", tx(lang, "توصيل", "Delivery")],
                ["pickup", tx(lang, "استلام من المتجر", "Pickup")],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setFulfillment(value)}
                className={"h-11 rounded-md border text-sm font-semibold " + (fulfillment === value ? "border-navy bg-navy text-paper" : "border-line bg-paper")}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-medium">{tx(lang, "طريقة التسجيل", "How to record payment")}</legend>
          <div className="mt-2 grid gap-2">
            {(
              [
                ["cod", tx(lang, "الدفع عند الاستلام", "Cash on delivery")],
                ["card", tx(lang, "دفع إلكتروني", "Electronic payment")],
                ["transfer", tx(lang, "تحويل مصرفي", "Bank transfer")],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setPayment(value)}
                className={"h-11 rounded-md border px-3 text-start text-sm font-semibold " + (payment === value ? "border-navy bg-mist" : "border-line bg-paper")}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <Field label={tx(lang, "ملاحظة", "Note")}>
          <input className={controlClass} value={note} onChange={(e) => setNote(e.target.value)} />
        </Field>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button className="w-full" onClick={submit}>
          {tx(lang, "تأكيد وتسجيل", "Confirm and record")}
        </Button>
      </div>
    </div>
  );
}
