import { createFileRoute, Link } from "@tanstack/react-router";
import { deliveryFee, pick } from "@/lib/catalog";
import { tx } from "@/lib/format";
import { useApp } from "@/lib/store";
import { useCatalog } from "@/lib/use-catalog";
import { Button, Empty, Money } from "@/components/ui";

export const Route = createFileRoute("/cart")({ component: CartPage });

function CartPage() {
  const lang = useApp((s) => s.lang);
  const cart = useApp((s) => s.cart);
  const setQty = useApp((s) => s.setQty);
  const city = useApp((s) => s.profile.city);
  const { products, stores } = useCatalog();
  const lines = cart
    .map((line) => ({ ...line, product: products.find((product) => product.id === line.productId) }))
    .filter((line) => line.product);
  const groups = new Map<string, typeof lines>();
  for (const line of lines) {
    const id = line.product!.storeId;
    groups.set(id, [...(groups.get(id) ?? []), line]);
  }
  let items = 0;
  let fees = 0;
  for (const [storeId, group] of groups) {
    const store = stores.find((item) => item.id === storeId);
    items += group.reduce((sum, line) => sum + line.product!.price * line.qty, 0);
    if (store) fees += deliveryFee(store.city, city, "delivery");
  }
  if (!lines.length) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Empty
          title={tx(lang, "السلة فارغة", "The cart is empty")}
          body={tx(lang, "أضف من أكثر من متجر. الدفع مرة واحدة، والطلبات تُفصل لكل متجر.", "Add from more than one store. You pay once; orders split per store.")}
          action={
            <Link to="/">
              <Button>{tx(lang, "إلى السوق", "To the market")}</Button>
            </Link>
          }
        />
      </div>
    );
  }
  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:grid-cols-[1fr_280px]">
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-semibold">{tx(lang, "السلة الموحّدة", "Unified cart")}</h1>
        {[...groups.entries()].map(([storeId, group]) => {
          const store = stores.find((item) => item.id === storeId);
          return (
            <section key={storeId} className="rounded-xl border border-line bg-paper p-4">
              <h2 className="font-semibold">{store ? pick(store, lang) : storeId}</h2>
              <ul className="mt-3 space-y-3">
                {group.map((line) => (
                  <li key={line.productId} className="flex items-center gap-3">
                    <img src={line.product!.image} alt="" className="size-16 rounded-md object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{pick(line.product!, lang)}</p>
                      <Money value={line.product!.price} className="text-sm text-muted" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="line" className="h-10 w-10 px-0" onClick={() => setQty(line.productId, line.qty - 1)}>
                        −
                      </Button>
                      <span className="w-6 text-center tabular-nums">{line.qty}</span>
                      <Button variant="line" className="h-10 w-10 px-0" onClick={() => setQty(line.productId, line.qty + 1)}>
                        +
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <aside className="h-fit rounded-xl border border-line bg-paper p-4">
        <p className="flex justify-between text-sm">
          <span>{tx(lang, "المنتجات", "Items")}</span>
          <Money value={items} />
        </p>
        <p className="mt-2 flex justify-between text-sm">
          <span>{tx(lang, "توصيل تقديري", "Estimated delivery")}</span>
          <Money value={fees} />
        </p>
        <p className="mt-3 flex justify-between font-semibold">
          <span>{tx(lang, "المجموع", "Total")}</span>
          <Money value={items + fees} />
        </p>
        <p className="mt-2 text-xs text-muted">{tx(lang, "يُحسب التوصيل لكل متجر على حدة. الاستلام من المتجر يلغي الرسوم.", "Delivery is priced per store. Pickup removes the fee.")}</p>
        <Link to="/checkout" className="mt-4 block">
          <Button className="w-full">{tx(lang, "إتمام الطلب", "Checkout")}</Button>
        </Link>
      </aside>
    </div>
  );
}
