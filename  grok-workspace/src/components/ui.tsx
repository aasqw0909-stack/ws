import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { pick, type Product, type Store } from "@/lib/catalog";
import { formatMoney, tx } from "@/lib/format";
import { useApp, type ItemStatus } from "@/lib/store";

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "line" | "ghost" | "danger" }) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-navy text-paper hover:bg-navy-deep",
        variant === "line" && "border border-line bg-paper text-ink hover:bg-mist",
        variant === "ghost" && "bg-transparent text-ink hover:bg-mist",
        variant === "danger" && "bg-paper text-danger hover:bg-mist",
        className,
      )}
      {...props}
    />
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}

export const controlClass =
  "h-11 w-full rounded-md border border-line bg-paper px-3 text-sm text-ink outline-none";

export function Money({ value, className }: { value: number; className?: string }) {
  const lang = useApp((s) => s.lang);
  return <span className={cn("tabular-nums", className)}>{formatMoney(value, lang)}</span>;
}

const STATUS_TONE: Record<ItemStatus, string> = {
  placed: "bg-mist text-ink",
  confirmed: "bg-mist text-navy",
  preparing: "bg-navy text-paper",
  out: "bg-sky text-navy-deep",
  delivered: "bg-ok text-paper",
  cancelled: "bg-mist text-danger",
};

export function StatusPill({ status }: { status: ItemStatus }) {
  const lang = useApp((s) => s.lang);
  const label = {
    placed: tx(lang, "بانتظار التأكيد", "Placed"),
    confirmed: tx(lang, "مؤكد", "Confirmed"),
    preparing: tx(lang, "قيد التجهيز", "Preparing"),
    out: tx(lang, "في الطريق", "On the way"),
    delivered: tx(lang, "تم التسليم", "Delivered"),
    cancelled: tx(lang, "ملغى", "Cancelled"),
  }[status];
  return (
    <span className={cn("inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold", STATUS_TONE[status])}>
      {label}
    </span>
  );
}

export function ProductCard({ product, store }: { product: Product; store?: Store }) {
  const lang = useApp((s) => s.lang);
  const add = useApp((s) => s.addToCart);
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-paper">
      <Link to="/product/$id" params={{ id: product.id }} className="block">
        <img src={product.image} alt="" className="aspect-square w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3">
        {store ? <p className="text-xs text-muted">{pick(store, lang)}</p> : null}
        <Link to="/product/$id" params={{ id: product.id }} className="font-semibold leading-snug">
          {pick(product, lang)}
        </Link>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <Money value={product.price} className="text-sm font-semibold" />
          <Button
            className="h-10 px-3"
            onClick={() => {
              const result = add(product.id);
              if (result === "stock") return;
            }}
          >
            {tx(lang, "أضف", "Add")}
          </Button>
        </div>
      </div>
    </article>
  );
}

export function Empty({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-paper px-6 py-12 text-center">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">{body}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function Panel({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="rounded-xl border border-line bg-paper p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}
