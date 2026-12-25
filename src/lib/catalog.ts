import rawCatalog from "../data/catalog.json";

export type CategoryId =
  | "storefronts"
  | "headless-commerce"
  | "b2b-wholesale"
  | "subscriptions-upsell"
  | "returns-postpurchase";

export type PricingModel = "commercial" | "freemium" | "oss" | "quote";
export type BillingCycle = "annual" | "monthly";

export interface RateCard {
  unit: "per_store" | "base_plus_gmv" | "base_plus_order" | "flat_tier";
  planName: string;
  annualMonthly: number;
  monthlyRate: number;
  gmvPct?: number;
  includedOrders?: number;
  perOrderFee?: number;
  freeTier?: boolean;
  note: string;
  sourceUrl: string;
  verifiedDate: string;
}

export interface OssInfo {
  repo: string;
  license: string;
  stars: number;
  pushedAt: string;
}

export interface CommerceTool {
  slug: string;
  name: string;
  cat: CategoryId;
  model: PricingModel;
  desc: string;
  url: string;
  pricingUrl: string;
  rate: RateCard | null;
  oss?: OssInfo | null;
}

export interface EstimateInputs {
  gmv: number;
  orders: number;
  stores: number;
  cycle: BillingCycle;
}

export const CATEGORIES: CategoryId[] = [
  "storefronts",
  "headless-commerce",
  "b2b-wholesale",
  "subscriptions-upsell",
  "returns-postpurchase",
];

const catalogData = rawCatalog as { verifiedDate: string; items: CommerceTool[] };
export const CATALOG_VERIFIED_DATE = catalogData.verifiedDate;
export const items: CommerceTool[] = catalogData.items;
export const pricedItems: CommerceTool[] = items.filter((it) => it.rate !== null || it.model === "oss");
export const bySlug = new Map<string, CommerceTool>(items.map((it) => [it.slug, it]));

export function estimateMonthly(item: CommerceTool, input: EstimateInputs): number | null {
  if (item.model === "oss") return 0;
  const r = item.rate;
  if (!r) return null;
  const base = input.cycle === "annual" ? r.annualMonthly : r.monthlyRate;
  if (r.unit === "per_store") {
    return Math.round(input.stores * base * 100) / 100;
  }
  if (r.unit === "base_plus_gmv") {
    const pctFee = input.gmv * ((r.gmvPct ?? 0) / 100);
    const ordFee = input.orders * (r.perOrderFee ?? 0);
    return Math.round((input.stores * base + pctFee + ordFee) * 100) / 100;
  }
  if (r.unit === "base_plus_order") {
    const extra = Math.max(0, input.orders - (r.includedOrders ?? 0));
    return Math.round((input.stores * base + extra * (r.perOrderFee ?? 0)) * 100) / 100;
  }
  return Math.round(base * 100) / 100;
}

export function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`;
}

export function middleRange(input: EstimateInputs): { low: number; high: number; sampleCount: number } {
  const vals = items
    .filter((it) => it.rate !== null && it.model !== "oss")
    .map((it) => estimateMonthly(it, input))
    .filter((v): v is number => v !== null && v > 0)
    .sort((a, b) => a - b);
  if (vals.length < 4) return { low: 0, high: 0, sampleCount: vals.length };
  return {
    low: Math.round(vals[Math.floor(vals.length * 0.2)]),
    high: Math.round(vals[Math.floor(vals.length * 0.8)]),
    sampleCount: vals.length,
  };
}

export function logoPath(slug: string): string {
  return `/media/items/logos/${slug}.png`;
}

export function previewPath(slug: string): string {
  return `/media/items/previews/${slug}.jpg`;
}
