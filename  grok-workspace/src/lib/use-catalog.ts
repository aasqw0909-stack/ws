import { useMemo } from "react";
import { listProducts, listStores } from "@/lib/catalog";
import { useApp } from "@/lib/store";

export function useCatalog() {
  const ownStore = useApp((s) => s.ownStore);
  const ownProducts = useApp((s) => s.ownProducts);
  const sold = useApp((s) => s.sold);
  const stores = useMemo(() => listStores(ownStore), [ownStore]);
  const products = useMemo(() => listProducts(ownStore, ownProducts), [ownStore, ownProducts]);
  function available(id: string) {
    const product = products.find((item) => item.id === id);
    if (!product) return 0;
    return Math.max(0, product.stock - (sold[id] ?? 0));
  }
  return { stores, products, available, sold };
}
