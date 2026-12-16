import { createFileRoute, Link } from "@tanstack/react-router";
import { cityName, pick, SECTORS } from "@/lib/catalog";
import { tx } from "@/lib/format";
import { useApp } from "@/lib/store";
import { useCatalog } from "@/lib/use-catalog";
import { Empty, ProductCard } from "@/components/ui";

export const Route = createFileRoute("/sector/$slug")({ component: SectorPage });

function SectorPage() {
  const { slug } = Route.useParams();
  const lang = useApp((s) => s.lang);
  const cityFilter = useApp((s) => s.cityFilter);
  const sector = SECTORS.find((item) => item.id === slug);
  const { stores, products } = useCatalog();
  if (!sector) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Empty title={tx(lang, "قطاع غير موجود", "Sector not found")} body={tx(lang, "ارجع إلى السوق واختر قطاعاً من القائمة.", "Return to the market and pick a sector.")} />
      </div>
    );
  }
  const sectorStores = stores.filter((store) => store.sector === sector.id && (cityFilter === "all" || store.city === cityFilter));
  const ids = new Set(sectorStores.map((store) => store.id));
  const items = products.filter((product) => ids.has(product.storeId));
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <p className="text-sm text-muted">{tx(lang, "السوق", "Market")}</p>
      <h1 className="mt-1 font-display text-3xl font-semibold">{tx(lang, sector.ar, sector.en)}</h1>
      <div className="mt-4 flex gap-2 overflow-x-auto">
        {sectorStores.map((store) => (
          <Link key={store.id} to="/store/$slug" params={{ slug: store.id }} className="shrink-0 rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold">
            {pick(store, lang)} · {cityName(store.city, lang)}
          </Link>
        ))}
      </div>
      {items.length === 0 ? (
        <div className="mt-6">
          <Empty title={tx(lang, "لا متاجر في هذه المدينة", "No stores in this city")} body={tx(lang, "غيّر المدينة من الشريط العلوي أو ارجع لاحقاً.", "Change the city in the top bar, or come back later.")} />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} store={sectorStores.find((store) => store.id === product.storeId)} />
          ))}
        </div>
      )}
    </div>
  );
}
