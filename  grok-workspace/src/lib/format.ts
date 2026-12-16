import type { Lang } from "@/lib/catalog";

export function tx(lang: Lang, ar: string, en: string) {
  return lang === "ar" ? ar : en;
}

export function formatMoney(value: number, lang: Lang) {
  const n = Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return lang === "ar" ? `${n} ج.س` : `SDG ${n}`;
}

export function formatWhen(iso: string) {
  return `${iso.slice(0, 10)} ${iso.slice(11, 16)}`;
}

export function nid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}
