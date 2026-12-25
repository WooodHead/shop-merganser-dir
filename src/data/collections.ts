export interface ComparePair {
  slug: string;
  a: string;
  b: string;
  title: string;
}

export interface BudgetScenario {
  slug: string;
  title: string;
  summary: string;
  gmv: number;
  orders: number;
  stores: number;
  cycle: "annual" | "monthly";
}

export interface GuideMeta {
  slug: string;
  titleEn: string;
  titleZh: string;
  summaryEn: string;
  summaryZh: string;
}

export const COMPARE_PAIRS: ComparePair[] = [
  { slug: "shopify-vs-bigcommerce", a: "shopify", b: "bigcommerce", title: "Shopify vs BigCommerce: GMV fees vs annual sales bands" },
  { slug: "shopify-vs-squarespace", a: "shopify", b: "squarespace", title: "Shopify vs Squarespace: Card fees and store builder plans" },
  { slug: "shopify-vs-wix", a: "shopify", b: "wix", title: "Shopify vs Wix: Hosted checkout and promo plan math" },
  { slug: "shopify-vs-webflow-ecom", a: "shopify", b: "webflow-ecom", title: "Shopify vs Webflow: Storefront operations vs design control" },
  { slug: "shopify-vs-volusion", a: "shopify", b: "volusion", title: "Shopify vs Volusion: Base monthly cost at $50K annual sales" },
  { slug: "bigcommerce-vs-squarespace", a: "bigcommerce", b: "squarespace", title: "BigCommerce vs Squarespace: Entry annual vs monthly cost" },
  { slug: "sellfy-vs-gumroad", a: "sellfy", b: "gumroad", title: "Sellfy vs Gumroad: Fixed $22/mo vs 10% + $0.50 per sale" },
  { slug: "sellfy-vs-sendowl", a: "sellfy", b: "sendowl", title: "Sellfy vs SendOwl: Digital store fee thresholds" },
  { slug: "podia-vs-gumroad", a: "podia", b: "gumroad", title: "Podia vs Gumroad: Flat Mover fee vs percentage cut" },
  { slug: "bigcartel-vs-fourthwall", a: "bigcartel", b: "fourthwall", title: "Big Cartel vs Fourthwall: Creator shop free and $15 tiers" },
  { slug: "weebly-vs-duda", a: "weebly", b: "duda", title: "Weebly vs Duda: Entry builder pricing for small catalogs" },
  { slug: "cartloom-vs-sendowl", a: "cartloom", b: "sendowl", title: "Cartloom vs SendOwl: Lightweight digital checkout pricing" },
  { slug: "medusa-vs-swell", a: "medusa", b: "swell", title: "Medusa vs Swell: Cloud headless tiers from $29/mo" },
  { slug: "medusa-vs-crystallize", a: "medusa", b: "crystallize", title: "Medusa vs Crystallize: Startup cloud vs $949/mo metered API" },
  { slug: "woocommerce-oss-vs-bagisto-oss", a: "woocommerce-oss", b: "bagisto-oss", title: "WooCommerce vs Bagisto: GPL-2.0 WordPress vs MIT Laravel" },
  { slug: "spree-oss-vs-solidus-oss", a: "spree-oss", b: "solidus-oss", title: "Spree vs Solidus: BSD-3-Clause Ruby commerce engines" },
  { slug: "sylius-oss-vs-shopware-oss", a: "sylius-oss", b: "shopware-oss", title: "Sylius vs Shopware: MIT Symfony headless architectures" },
  { slug: "evershop-oss-vs-mercur-oss", a: "evershop-oss", b: "mercur-oss", title: "EverShop vs Mercur: TypeScript GPL-3.0 vs MIT marketplace" },
  { slug: "magento-oss-vs-sylius-oss", a: "magento-oss", b: "sylius-oss", title: "Magento 2 vs Sylius: OSL-3.0 vs MIT licensing review" },
  { slug: "sparklayer-vs-zoey", a: "sparklayer", b: "zoey", title: "SparkLayer vs Zoey: $49/mo B2B overlay vs $600/mo portal" },
  { slug: "sparklayer-vs-b2b-king", a: "sparklayer", b: "b2b-king", title: "SparkLayer vs B2BKing: Monthly SaaS vs annualized plugin" },
  { slug: "recharge-vs-skio", a: "recharge", b: "skio", title: "Recharge vs Skio: Flat tier vs $499/mo + 1.25% + $0.20" },
  { slug: "recharge-vs-stay-ai", a: "recharge", b: "stay-ai", title: "Recharge vs Stay AI: Subscription retention fee structures" },
  { slug: "skio-vs-loop-sub", a: "skio", b: "loop-sub", title: "Skio vs Loop Subscriptions: Transaction cut vs $0/order fee" },
  { slug: "paywhirl-vs-seal-sub", a: "paywhirl", b: "seal-sub", title: "PayWhirl vs Seal Subscriptions: 3% starter vs 0% free cap" },
  { slug: "cratejoy-vs-subbly", a: "cratejoy", b: "subbly", title: "Cratejoy vs Subbly: Subscription box base plans" },
  { slug: "samcart-vs-subi-co", a: "samcart", b: "subi-co", title: "SamCart vs Subi: Checkout suite vs recurring order tiers" },
  { slug: "loopreturns-vs-returngo", a: "loopreturns", b: "returngo", title: "Loop Returns vs ReturnGO: $340/mo vs $147/mo starting cost" },
  { slug: "redo-vs-rich-returns", a: "redo", b: "rich-returns", title: "Redo vs Rich Returns: $0.40/order vs return-cap overages" },
  { slug: "parcelpanel-vs-17track", a: "parcelpanel", b: "17track", title: "ParcelPanel vs 17TRACK: Modular $35 suites vs $9 tracking" },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { slug: "solo-creator-1k-annual", title: "Solo creator ($1K GMV · 25 orders)", summary: "Early digital goods launch comparing 0% flat plans against percentage fees.", gmv: 1000, orders: 25, stores: 1, cycle: "annual" },
  { slug: "solo-creator-5k-monthly", title: "Growing creator ($5K GMV · 120 orders)", summary: "Monthly flexibility while testing product demand across digital SKUs.", gmv: 5000, orders: 120, stores: 1, cycle: "monthly" },
  { slug: "starter-dtc-10k-annual", title: "Starter DTC ($10K GMV · 200 orders)", summary: "First full-time storefront evaluating annual subscription discounts.", gmv: 10000, orders: 200, stores: 1, cycle: "annual" },
  { slug: "starter-dtc-10k-monthly", title: "Starter DTC ($10K GMV · 200 orders, monthly)", summary: "Month-to-month software baseline without annual lock-in.", gmv: 10000, orders: 200, stores: 1, cycle: "monthly" },
  { slug: "dtc-brand-25k-annual", title: "Core DTC ($25K GMV · 500 orders)", summary: "Default benchmark for storefront, subscription app, and tracking stack.", gmv: 25000, orders: 500, stores: 1, cycle: "annual" },
  { slug: "dtc-brand-25k-monthly", title: "Core DTC ($25K GMV · 500 orders, monthly)", summary: "Monthly billing comparison at 500 shipments and returns eligibility.", gmv: 25000, orders: 500, stores: 1, cycle: "monthly" },
  { slug: "scaling-dtc-50k-annual", title: "Scaling DTC ($50K GMV · 900 orders)", summary: "Approaching higher order-volume thresholds on returns and subscriptions.", gmv: 50000, orders: 900, stores: 1, cycle: "annual" },
  { slug: "scaling-dtc-75k-annual", title: "Mid-market DTC ($75K GMV · 1,200 orders)", summary: "Transaction percentage fees begin overtaking fixed monthly tiers.", gmv: 75000, orders: 1200, stores: 1, cycle: "annual" },
  { slug: "high-aov-100k-400ord", title: "High-AOV brand ($100K GMV · 400 orders)", summary: "$250 average order value where percentage cuts dominate fixed fees.", gmv: 100000, orders: 400, stores: 1, cycle: "annual" },
  { slug: "high-vol-100k-3000ord", title: "High-volume store ($100K GMV · 3,000 orders)", summary: "$33 average order value sensitive to $0.20–$0.40 per-order charges.", gmv: 100000, orders: 3000, stores: 1, cycle: "annual" },
  { slug: "multi-store-2x-50k", title: "Two-brand operator ($50K GMV · 2 stores)", summary: "Dual storefronts testing per-store vs flat-tier SaaS pricing.", gmv: 50000, orders: 1000, stores: 2, cycle: "annual" },
  { slug: "multi-store-3x-120k", title: "Three-region DTC ($120K GMV · 3 stores)", summary: "Regional storefront stack multiplying per-store licensing fees.", gmv: 120000, orders: 2200, stores: 3, cycle: "annual" },
  { slug: "multi-store-5x-250k", title: "Portfolio group ($250K GMV · 5 stores)", summary: "Brand aggregator comparing five hosted licenses vs open-source engines.", gmv: 250000, orders: 4500, stores: 5, cycle: "annual" },
  { slug: "headless-launch-40k", title: "Headless launch ($40K GMV · 650 orders)", summary: "Evaluating API-first commerce platforms for custom frontends.", gmv: 40000, orders: 650, stores: 1, cycle: "annual" },
  { slug: "b2b-wholesale-80k-150ord", title: "Wholesale portal ($80K GMV · 150 orders)", summary: "Low order count with large average invoice sizes for B2B buyers.", gmv: 80000, orders: 150, stores: 1, cycle: "annual" },
  { slug: "b2b-wholesale-200k-300ord", title: "Distributor B2B ($200K GMV · 300 orders)", summary: "High-value wholesale orders across account-specific catalogs.", gmv: 200000, orders: 300, stores: 2, cycle: "annual" },
  { slug: "sub-box-15k-400ord", title: "Subscription box ($15K GMV · 400 orders)", summary: "Recurring monthly replenishment comparing base vs % transaction fees.", gmv: 15000, orders: 400, stores: 1, cycle: "annual" },
  { slug: "sub-brand-60k-1500ord", title: "Recurring DTC ($60K GMV · 1,500 orders)", summary: "Break-even test comparing Recharge/Loop flat fees against Skio/Stay AI.", gmv: 60000, orders: 1500, stores: 1, cycle: "annual" },
  { slug: "returns-low-30ret", title: "Low-return store ($18K GMV · 30 returns)", summary: "Small monthly return volume inside starter return-portal allowances.", gmv: 18000, orders: 30, stores: 1, cycle: "annual" },
  { slug: "returns-mid-250ret", title: "Apparel returns ($55K GMV · 250 returns)", summary: "Over-allowance return volume testing per-request overage fees.", gmv: 55000, orders: 250, stores: 1, cycle: "annual" },
  { slug: "returns-peak-1000ret", title: "Peak-season returns ($220K GMV · 1,000 returns)", summary: "Holiday peak comparing flat $340+ portals against per-order add-ons.", gmv: 220000, orders: 1000, stores: 1, cycle: "monthly" },
  { slug: "agency-retainer-4stores", title: "Agency stack ($90K GMV · 4 stores)", summary: "Four client storefronts audited across recurring monthly fees.", gmv: 90000, orders: 1800, stores: 4, cycle: "monthly" },
  { slug: "enterprise-500k-annual", title: "Enterprise DTC ($500K GMV · 8,000 orders)", summary: "High-GMV stress test highlighting transaction-percentage exposure.", gmv: 500000, orders: 8000, stores: 2, cycle: "annual" },
  { slug: "digital-goods-20k-800ord", title: "Digital goods ($20K GMV · 800 orders)", summary: "Zero-shipping downloads weighing Gumroad cuts vs flat SaaS fees.", gmv: 20000, orders: 800, stores: 1, cycle: "annual" },
];

export const GUIDES: GuideMeta[] = [
  {
    slug: "storefront-and-transaction-fee-pricing-2026",
    titleEn: "2026 Storefront & Transaction Fee Pricing Guide",
    titleZh: "2026 年独立站建站月费与交易抽成采购指南",
    summaryEn: "Compare hosted storefronts, card processing percentages, annual discounts, and break-even GMV thresholds across 15 verified rate cards.",
    summaryZh: "对比 15 套已核验独立站报价的月费、银行卡费率、年付折扣与月交易额盈亏平衡点。",
  },
  {
    slug: "headless-and-b2b-wholesale-platform-costs-2026",
    titleEn: "2026 Headless Commerce & B2B Wholesale Cost Analysis",
    titleZh: "2026 年无头商务与 B2B 批发门户成本分析",
    summaryEn: "How cloud headless tiers, metered order charges, B2B storefront overlays, and sales-rep seat licenses scale with order volume.",
    summaryZh: "拆解无头云档位、超量订单计费、B2B 批发扩展与销售代表席位的真实费用变化。",
  },
  {
    slug: "subscriptions-and-post-purchase-returns-fees-2026",
    titleEn: "2026 Subscriptions & Post-Purchase Returns Fee Audit",
    titleZh: "2026 年订阅复购与售后退换货收费核查报告",
    summaryEn: "Evaluating flat monthly subscription plans vs percentage cuts, plus return-portal allowances, overages, and Checkout+ models.",
    summaryZh: "对比固定月费与抽成型订阅应用，以及退换货门户包量、超量单价与结账保护模式。",
  },
  {
    slug: "open-source-ecommerce-engines-audit-2026",
    titleEn: "2026 Open-Source E-Commerce Engines & SPDX License Audit",
    titleZh: "2026 年开源电商引擎与 SPDX 许可核查清单",
    summaryEn: "License review, live GitHub star counts, and maintenance activity across all 12 verified clean-SPDX open-source commerce repositories.",
    summaryZh: "完整盘点 12 个已核验开源电商仓库的协议类型、最新星标数与维护活跃状态。",
  },
];
