import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Bell, Search, ShoppingBag, UserRound } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { CITIES, type CityId } from "@/lib/catalog";
import { tx } from "@/lib/format";
import { useApp, hydrateApp } from "@/lib/store";
import { Button, controlClass } from "@/components/ui";

export function Boot() {
  const lang = useApp((s) => s.lang);
  useEffect(() => {
    hydrateApp();
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  return null;
}

const NAV = [
  { to: "/", labelAr: "السوق", labelEn: "Shop", on: (path: string) => path === "/" || path.startsWith("/sector") || path.startsWith("/store") || path.startsWith("/product") || path.startsWith("/search") || path.startsWith("/cart") },
  { to: "/manage", labelAr: "الإدارة", labelEn: "Manage", on: (path: string) => path.startsWith("/manage") },
  { to: "/deliver", labelAr: "التوصيل", labelEn: "Deliver", on: (path: string) => path.startsWith("/deliver") },
  { to: "/ai", labelAr: "الذكاء", labelEn: "AI", on: (path: string) => path.startsWith("/ai") },
  { to: "/grow", labelAr: "النمو", labelEn: "Grow", on: (path: string) => path.startsWith("/grow") },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}

function Header() {
  const lang = useApp((s) => s.lang);
  const setLang = useApp((s) => s.setLang);
  const cart = useApp((s) => s.cart);
  const notices = useApp((s) => s.notices);
  const mark = useApp((s) => s.markNotices);
  const cityFilter = useApp((s) => s.cityFilter);
  const setCity = useApp((s) => s.setCityFilter);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  const unread = notices.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link to="/" className="shrink-0">
          <img src="/brand/logo.png" alt="WAD SHARAF Business Cloud" className="h-11 w-auto md:h-12" />
        </Link>
        <SearchForm className="hidden min-w-0 flex-1 md:block" />
        <div className="ms-auto flex items-center gap-1">
          <Button variant="ghost" className="h-11 px-3" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>
            {lang === "ar" ? "EN" : "عربي"}
          </Button>
          <div className="relative">
            <Button
              variant="ghost"
              className="h-11 w-11 px-0"
              aria-label={tx(lang, "التنبيهات", "Notices")}
              onClick={() => {
                setOpen((v) => !v);
                mark();
              }}
            >
              <Bell className="size-5" />
              {unread > 0 ? (
                <span className="absolute end-1 top-1 grid size-4 place-items-center rounded-full bg-navy text-[10px] text-paper tabular-nums">
                  {unread}
                </span>
              ) : null}
            </Button>
            {open ? (
              <div className="absolute end-0 z-40 mt-1 w-72 rounded-lg border border-line bg-paper p-2 shadow-sm">
                {notices.length === 0 ? (
                  <p className="px-2 py-3 text-sm text-muted">{tx(lang, "لا تنبيهات", "No notices")}</p>
                ) : (
                  <ul className="max-h-80 space-y-1 overflow-auto">
                    {notices.slice(0, 8).map((n) => (
                      <li key={n.id} className="rounded-md px-2 py-2 text-sm">
                        {tx(lang, n.ar, n.en)}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null}
          </div>
          <Link to="/cart" aria-label={tx(lang, "السلة", "Cart")} className="relative grid size-11 place-items-center rounded-md hover:bg-mist">
            <ShoppingBag className="size-5" />
            {count > 0 ? (
              <span className="absolute end-1 top-1 grid size-4 place-items-center rounded-full bg-sky text-[10px] font-semibold text-navy-deep tabular-nums">
                {count}
              </span>
            ) : null}
          </Link>
          <Link to="/account" aria-label={tx(lang, "الحساب", "Account")} className="grid size-11 place-items-center rounded-md hover:bg-mist">
            <UserRound className="size-5" />
          </Link>
        </div>
      </div>
      <div className="mx-auto px-4 pb-3 md:hidden">
        <SearchForm />
      </div>
      <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 pb-3">
        {NAV.map((item) => {
          const active = item.on(path);
          return (
            <Link
              key={item.to}
              to={item.to}
              search={item.to === "/manage" ? { tab: "overview" } : undefined}
              className={
                "inline-flex h-11 shrink-0 items-center rounded-full px-4 text-sm font-semibold " +
                (active ? "bg-navy text-paper" : "text-ink hover:bg-mist")
              }
            >
              {tx(lang, item.labelAr, item.labelEn)}
            </Link>
          );
        })}
        <label className="ms-auto inline-flex h-11 shrink-0 items-center gap-2 text-sm">
          <span className="text-muted">{tx(lang, "المدينة", "City")}</span>
          <select
            className="h-11 rounded-md border border-line bg-paper px-2"
            value={cityFilter}
            onChange={(e) => setCity(e.target.value as CityId | "all")}
          >
            <option value="all">{tx(lang, "كل المدن", "All cities")}</option>
            {CITIES.map((city) => (
              <option key={city.id} value={city.id}>
                {tx(lang, city.ar, city.en)}
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  );
}

function SearchForm({ className }: { className?: string }) {
  const lang = useApp((s) => s.lang);
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void navigate({ to: "/search", search: { q: q.trim() } });
  }
  return (
    <form onSubmit={onSubmit} className={className}>
      <div className="relative">
        <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={tx(lang, "ابحث عن منتج أو متجر", "Search a product or store")}
          className={controlClass + " ps-10"}
        />
      </div>
    </form>
  );
}

function Footer() {
  const lang = useApp((s) => s.lang);
  return (
    <footer className="mt-8 bg-navy-deep text-paper">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-3">
        <div>
          <img src="/brand/logo.png" alt="" className="h-10 w-auto rounded-md bg-paper px-2 py-1" />
          <p className="mt-3 text-sm text-paper/80">SHOP · MANAGE · DELIVER · GROW</p>
          <p className="mt-2 text-sm text-paper/80">{tx(lang, "معاً نبني مستقبلاً رقمياً أفضل", "Building a better digital future together")}</p>
        </div>
        <div className="text-sm leading-7 text-paper/80">
          <p>info@wadsharaf.com</p>
          <p dir="ltr">+249 916 063 519</p>
          <p>wadsharaf.com</p>
        </div>
        <div className="flex flex-col items-start gap-2 text-sm">
          <Link to="/support" className="hover:underline">
            {tx(lang, "الدعم", "Support")}
          </Link>
          <Link to="/admin" className="hover:underline">
            {tx(lang, "الإدارة المركزية", "Central admin")}
          </Link>
          <Link to="/account" className="hover:underline">
            {tx(lang, "الحساب الموحّد", "Unified account")}
          </Link>
          <p className="text-paper/60">{tx(lang, "الإطلاق الأول: جمهورية السودان", "First launch: Republic of the Sudan")}</p>
        </div>
      </div>
    </footer>
  );
}
