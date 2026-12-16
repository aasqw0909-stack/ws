import { createFileRoute } from "@tanstack/react-router";
import { cityName, pick, sectorName } from "@/lib/catalog";
import { tx } from "@/lib/format";
import { useApp } from "@/lib/store";
import { useCatalog } from "@/lib/use-catalog";
import { Empty, ProductCard } from "@/components/ui";

export const Route = createFileRoute("/store/$slug")({ component: StorePage });

function StorePage() {
  const { slug } = Route.useParams();
  const lang = useApp((s) => s.lang);
  const { stores, products } = useCatalog();
  const store = stores.find((item) => item.id === slug);
  if (!store) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Empty
          title={tx(lang, "المتجر غير ظاهر", "This store is not listed")}
          body={tx(lang, "قد يكون بانتظار الاعتماد، أو أن الرابط غير صحيح.", "It may be waiting for approval, or the link is wrong.")}
        />
      </div>
    );
  }
  const items = products.filter((product) => product.storeId === store.id);
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <p className="text-sm text-muted">{sectorName(store.sector, lang)} · {cityName(store.city, lang)}</p>
      <h1 className="mt-1 font-display text-3xl font-semibold">{pick(store, lang)}</h1>
      <p className="mt-2 max-w-2xl text-muted">{lang === "ar" ? store.aboutAr : store.aboutEn}</p>
      <p className="mt-2 text-sm">
        {store.rating > 0
          ? tx(lang, `${store.rating.toFixed(1)} من 5 · ${store.reviews} تقييماً مرتبطاً بطلبات`, `${store.rating.toFixed(1)} / 5 · ${store.reviews} reviews tied to orders`)
          : tx(lang, "متجر جديد بلا تقييمات بعد", "New store, no reviews yet")}
      </p>
      <p className="mt-3 max-w-2xl rounded-lg bg-paper px-3 py-2 text-sm text-muted">{lang === "ar" ? store.policyAr : store.policyEn}</p>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} store={store} />
        ))}
      </div>
    </div>
  );
}
