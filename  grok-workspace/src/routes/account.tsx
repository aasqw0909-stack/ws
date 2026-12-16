import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { CITIES, type CityId } from "@/lib/catalog";
import { tx } from "@/lib/format";
import { useApp } from "@/lib/store";
import { Button, controlClass, Field } from "@/components/ui";

export const Route = createFileRoute("/account")({ component: AccountPage });

function AccountPage() {
  const lang = useApp((s) => s.lang);
  const profile = useApp((s) => s.profile);
  const save = useApp((s) => s.saveProfile);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(profile.address);
  const [city, setCity] = useState<CityId>(profile.city);
  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <h1 className="font-display text-3xl font-semibold">{tx(lang, "الحساب الموحّد", "Unified account")}</h1>
      <p className="mt-2 text-sm text-muted">
        {tx(
          lang,
          "نفس الشخص يمكن أن يشتري، ويدير منشأة، وينفّذ توصيلاً. كل منشأة تبقى ببياناتها.",
          "The same person can buy, run a business, and deliver. Each business keeps its own records.",
        )}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <Link to="/orders" className="rounded-lg border border-line bg-paper px-3 py-3 font-semibold">
          {tx(lang, "طلباتي", "My orders")}
        </Link>
        <Link to="/manage" search={{ tab: "overview" }} className="rounded-lg border border-line bg-paper px-3 py-3 font-semibold">
          {tx(lang, "منشأتي", "My business")}
        </Link>
        <Link to="/deliver" className="rounded-lg border border-line bg-paper px-3 py-3 font-semibold">
          {tx(lang, "التوصيل", "Delivery")}
        </Link>
        <Link to="/admin" className="rounded-lg border border-line bg-paper px-3 py-3 font-semibold">
          {tx(lang, "الإدارة", "Admin")}
        </Link>
      </div>
      <div className="mt-6 space-y-3 rounded-xl border border-line bg-paper p-4">
        <Field label={tx(lang, "الاسم", "Name")}>
          <input className={controlClass} value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label={tx(lang, "الجوال", "Phone")}>
          <input className={controlClass} value={phone} onChange={(e) => setPhone(e.target.value)} />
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
        <Button
          onClick={() => {
            save({ name: name.trim(), phone: phone.trim(), address: address.trim(), city });
            toast.success(tx(lang, "حُفظ الحساب على هذا الجهاز", "Saved on this device"));
          }}
        >
          {tx(lang, "حفظ", "Save")}
        </Button>
      </div>
    </div>
  );
}
