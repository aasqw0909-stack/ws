import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { pick } from "@/lib/catalog";
import { tx } from "@/lib/format";
import { useApp } from "@/lib/store";
import { useCatalog } from "@/lib/use-catalog";
import { Button, Empty, Money } from "@/components/ui";

export const Route = createFileRoute("/product/$id")({ component: ProductPage });

function ProductPage() {
  const { id } = Route.useParams();
  const lang = useApp((s) => s.lang);
  const add = useApp((s) => s.addToCart);
  const { products, stores, available } = useCatalog();
  const product = products.find((item) => item.id === id);
  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Empty title={tx(lang, "المنتج غير متاح", "Product unavailable")} body={tx(lang, "ربما نفد أو لم يُعتمد متجره.", "It may be gone, or its store is not approved.")} />
      </div>
    );
  }
  const store = stores.find((item) => item.id === product.storeId);
  const left = available(product.id);
  const kind = {
    physical: tx(lang, "منتج", "Product"),
    digital: tx(lang, "منتج رقمي", "Digital"),
    service: tx(lang, "خدمة أو موعد", "Service or booking"),
  }[product.kind];
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:grid-cols-2">
      <img src={product.image} alt="" className="aspect-square w-full rounded-xl object-cover" />
      <div>
        <p className="text-sm text-muted">{kind}</p>
        <h1 className="mt-1 font-display text-3xl font-semibold">{pick(product, lang)}</h1>
        {store ? (
          <Link to="/store/$slug" params={{ slug: store.id }} className="mt-2 inline-block text-sm font-semibold text-navy">
            {pick(store, lang)}
          </Link>
        ) : null}
        <p className="mt-4 text-muted">{lang === "ar" ? product.blurbAr : product.blurbEn}</p>
        <p className="mt-4 font-display text-2xl font-semibold">
          <Money value={product.price} />
        </p>
        <p className="mt-1 text-sm text-muted">{tx(lang, `المتوفر: ${left}`, `Available: ${left}`)}</p>
        <Button
          className="mt-6"
          disabled={left < 1}
          onClick={() => {
            const result = add(product.id);
            if (result === "ok") toast.success(tx(lang, "أُضيف إلى السلة", "Added to the cart"));
            if (result === "stock") toast.error(tx(lang, "الكمية غير متوفرة", "Not enough stock"));
          }}
        >
          {left < 1 ? tx(lang, "نفد", "Out of stock") : tx(lang, "أضف إلى السلة", "Add to cart")}
        </Button>
      </div>
    </div>
  );
}
