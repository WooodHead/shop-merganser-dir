import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";

export function categoryLabel(cat: CategoryId, m: Messages): string {
  if (cat === "storefronts") return m.catStorefronts;
  if (cat === "headless-commerce") return m.catHeadless;
  if (cat === "b2b-wholesale") return m.catWholesale;
  if (cat === "subscriptions-upsell") return m.catSubs;
  return m.catReturns;
}

export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}

export function unitLabel(unit: RateCard["unit"] | "oss" | "quote", m: Messages): string {
  if (unit === "per_store") return m.unitPerStore;
  if (unit === "base_plus_gmv") return m.unitBasePlusGmv;
  if (unit === "base_plus_order") return m.unitBasePlusOrder;
  if (unit === "flat_tier") return m.unitFlatTier;
  if (unit === "oss") return m.modelOss;
  return m.unitQuote;
}
