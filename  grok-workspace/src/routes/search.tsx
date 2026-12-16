import { createFileRoute } from "@tanstack/react-router";
import { tx } from "@/lib/format";
import { useApp } from "@/lib/store";
import { useCatalog } from "@/lib/use-catalog";
import { Empty, ProductCard } from "@/components/ui";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const lang = useApp((s) => s.lang);
  const { products, stores } = useCatalog();
  const needle = q.trim().toLowerCase();
  const items = needle
    ? products.filter((product) => {
        const store = stores.find((item) => item.id === product.storeId);
        const blob = `${product.nameAr} ${product.nameEn} ${store?.nameAr ?? ""} ${store?.nameEn ?? ""}`.toLowerCase();
        return blob.includes(needle);
      })
    : products;
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="font-display text-3xl font-semibold">{tx(lang, "البحث", "Search")}</h1>
      <p className="mt-1 text-sm text-muted">{q ? tx(lang, `نتائج «${q}»`, `Results for “${q}”`) : tx(lang, "كل المنتجات الظاهرة", "Every listed product")}</p>
      {items.length === 0 ? (
        <div className="mt-6">
          <Empty title={tx(lang, "لا نتائج", "No results")} body={tx(lang, "جرّب اسماً أقصر أو تصفّح القطاعات.", "Try a shorter name, or browse sectors.")} />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} store={stores.find((store) => store.id === product.storeId)} />
          ))}
        </div>
      )}
    </div>
  );
}
