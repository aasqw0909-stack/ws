import { createFileRoute, Link } from "@tanstack/react-router";
import { cityName, pick, SECTORS } from "@/lib/catalog";
import { tx } from "@/lib/format";
import { useApp } from "@/lib/store";
import { useCatalog } from "@/lib/use-catalog";
import { Button, ProductCard } from "@/components/ui";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const lang = useApp((s) => s.lang);
  const cityFilter = useApp((s) => s.cityFilter);
  const orders = useApp((s) => s.orders);
  const { stores, products } = useCatalog();
  const visibleStores = stores.filter((store) => cityFilter === "all" || store.city === cityFilter);
  const visibleIds = new Set(visibleStores.map((store) => store.id));
  const featured = products.filter((product) => visibleIds.has(product.storeId)).slice(0, 8);
  const live = orders.find((order) => order.subs.some((sub) => sub.status !== "delivered" && sub.status !== "cancelled"));

  return (
    <div>
      <p className="bg-navy px-4 py-2 text-center text-sm text-paper">
        {tx(lang, "الإطلاق الأول في جمهورية السودان — عواصم الولايات تباعاً", "First launch in the Republic of the Sudan — state capitals in sequence")}
      </p>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 md:grid-cols-2 md:py-12">
        <div>
          <p className="text-sm font-semibold tracking-wide text-navy">WAD SHARAF</p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            {tx(lang, "منصة واحدة للتسوق والإدارة والتوصيل والنمو", "One platform to shop, manage, deliver, and grow")}
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted">
            {tx(
              lang,
              "حساب موحّد للمشتري وصاحب المنشأة ومندوب التوصيل. سلة واحدة من عدة متاجر، وطلب مستقل لكل متجر.",
              "One account for buyers, owners, and couriers. One cart across stores, and a separate order for each store.",
            )}
          </p>
          <p className="mt-3 text-sm font-semibold tracking-wide text-navy">SHOP · MANAGE · DELIVER · GROW</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/sector/$slug" params={{ slug: "food" }}>
              <Button>{tx(lang, "ادخل السوق", "Enter the market")}</Button>
            </Link>
            <Link to="/manage" search={{ tab: "overview" }}>
              <Button variant="line">{tx(lang, "افتح منشأتك", "Open your business")}</Button>
            </Link>
          </div>
        </div>
        <figure className="overflow-hidden rounded-xl border border-line bg-paper">
          <img src="/media/hero.jpg" alt="" className="aspect-video w-full object-cover" />
          <figcaption className="px-4 py-3 text-sm text-muted">
            {tx(lang, "بنية أعمال رقمية، لا متجر واحد فقط.", "A business system, not a single shop.")}
          </figcaption>
        </figure>
      </section>

      {live ? (
        <div className="mx-auto mb-6 max-w-6xl px-4">
          <Link to="/orders/$id" params={{ id: live.id }} className="flex items-center justify-between gap-3 rounded-xl bg-navy px-4 py-3 text-paper">
            <span className="text-sm">
              {tx(lang, `طلب ${live.id} ما زال مفتوحاً`, `Order ${live.id} is still open`)}
            </span>
            <span className="text-sm font-semibold">{tx(lang, "التتبّع", "Track")}</span>
          </Link>
        </div>
      ) : null}

      <section className="mx-auto max-w-6xl px-4">
        <h2 className="font-display text-2xl font-semibold">{tx(lang, "القطاعات", "Sectors")}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
          {SECTORS.map((sector) => (
            <Link key={sector.id} to="/sector/$slug" params={{ slug: sector.id }} className="overflow-hidden rounded-xl border border-line bg-paper">
              <img src={sector.image} alt="" className="aspect-[4/3] w-full object-cover" />
              <p className="px-3 py-3 text-sm font-semibold">{tx(lang, sector.ar, sector.en)}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-6xl px-4">
        <div className="flex items-end justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold">{tx(lang, "متاجر معتمدة", "Approved stores")}</h2>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {visibleStores.slice(0, 6).map((store) => (
            <Link key={store.id} to="/store/$slug" params={{ slug: store.id }} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper p-4">
              <div>
                <p className="font-semibold">{pick(store, lang)}</p>
                <p className="text-sm text-muted">
                  {cityName(store.city, lang)} · {store.rating > 0 ? store.rating.toFixed(1) : tx(lang, "جديد", "New")}
                </p>
              </div>
              <span className="text-sm font-semibold text-navy">{tx(lang, "المتجر", "Store")}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-6xl px-4 pb-4">
        <h2 className="font-display text-2xl font-semibold">{tx(lang, "منتجات", "Products")}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} store={visibleStores.find((store) => store.id === product.storeId)} />
          ))}
        </div>
      </section>
    </div>
  );
}
