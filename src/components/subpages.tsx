import { useEffect, useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import { bySlug, estimateMonthly, formatMoney, items, logoPath, middleRange, previewPath } from "../lib/catalog";
import { loadGuideDoc, type GuideDoc } from "../lib/guides";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";
import { trackEvent } from "../lib/telemetry";
import { useShopMerganserAccount } from "./shell";

export function ToolDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const item = bySlug.get(slug);
  const href = (p: string) => localizePath(p, locale);
  if (!item) {
    return (
      <main className="sm-main"><div className="sm-panel"><h1>404</h1><a href={href("/")}>{m.backHome}</a></div></main>
    );
  }
  const input = { gmv: 25000, orders: 500, stores: 1, cycle: "annual" as const };
  const est = estimateMonthly(item, input);
  const related = items.filter((x) => x.cat === item.cat && x.slug !== item.slug).slice(0, 6);

  return (
    <main className="sm-main">
      <div style={{ marginBottom: 14 }}><a href={href("/")}>← {m.toolBack}</a></div>
      <div className="sm-panel" style={{ marginBottom: 22 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src={logoPath(item.slug)} alt="" style={{ width: 48, height: 48, borderRadius: 9, border: "1px solid var(--sm-border)", background: "#fff", objectFit: "contain" }} />
            <div>
              <h1 style={{ fontSize: 30, color: "var(--sm-ink)" }}>{item.name}</h1>
              <div style={{ fontSize: 14, color: "var(--sm-ink-muted)" }}>{categoryLabel(item.cat, m)} · {modelLabel(item.model, m)}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="sm-btn sm-btn-secondary">{m.toolVisitSite}</a>
            <a href={item.pricingUrl} target="_blank" rel="noopener noreferrer" className="sm-btn sm-btn-sage">{m.toolVisitPricing}</a>
          </div>
        </div>
        <div className="sm-two-col">
          <div>
            <img src={previewPath(item.slug)} alt={`${item.name} preview`} style={{ width: "100%", borderRadius: 8, border: "1px solid var(--sm-border)", aspectRatio: "16/10", objectFit: "cover" }} />
            <p style={{ marginTop: 14, color: "var(--sm-ink-muted)" }}>{item.desc}</p>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--sm-ink-muted)" }}>
              {fmt(m.toolEstAtCurrent, { gmv: "25,000", ord: 500, sto: 1, cycle: m.cycleAnnual })}
            </div>
            <div className="sm-mono" style={{ fontSize: 32, fontWeight: 600, color: "var(--sm-ink)", margin: "6px 0 12px" }}>
              {est === null ? m.modelQuote : est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`}
            </div>
            {item.rate ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14 }}>
                <div><strong>{m.colUnit}:</strong> {unitLabel(item.rate.unit, m)}</div>
                <div><strong>{m.cycleAnnual}:</strong> <span className="sm-mono">{formatMoney(item.rate.annualMonthly)}</span></div>
                <div><strong>{m.cycleMonthly}:</strong> <span className="sm-mono">{formatMoney(item.rate.monthlyRate)}</span></div>
                {item.rate.gmvPct ? <div><strong>GMV %:</strong> <span className="sm-mono">{item.rate.gmvPct}%</span></div> : null}
                {item.rate.includedOrders ? <div><strong>Included orders:</strong> <span className="sm-mono">{item.rate.includedOrders}</span></div> : null}
                {item.rate.perOrderFee ? <div><strong>Per-order fee:</strong> <span className="sm-mono">{formatMoney(item.rate.perOrderFee)}</span></div> : null}
                <div><strong>{m.toolPricingNote}:</strong> {item.rate.note}</div>
                <div><strong>{m.toolVerifiedDate}:</strong> {item.rate.verifiedDate}</div>
              </div>
            ) : item.oss ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14 }}>
                <div><strong>{m.toolOssLicense}:</strong> {item.oss.license}</div>
                <div><strong>{m.toolOssStars}:</strong> <span className="sm-mono">{item.oss.stars.toLocaleString("en-US")}</span></div>
                <div><strong>{m.updatedLabel}:</strong> {item.oss.pushedAt}</div>
                <div><a href={item.url} target="_blank" rel="noopener noreferrer">{item.oss.repo} →</a></div>
              </div>
            ) : (
              <p style={{ color: "var(--sm-ink-muted)" }}>Vendor requires a custom quote. Confirm GMV bands, processing percentages, app add-ons, and contract terms directly before signing.</p>
            )}
          </div>
        </div>
      </div>

      <section>
        <h2 style={{ fontSize: 21, color: "var(--sm-ink)", marginBottom: 12 }}>{m.toolRelated}</h2>
        <div className="sm-grid">
          {related.map((r) => (
            <a key={r.slug} href={href(`/tools/${r.slug}`)} className="sm-oss-card" style={{ color: "inherit", textDecoration: "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <img src={logoPath(r.slug)} alt="" className="sm-logo" />
                <strong style={{ color: "var(--sm-ink)" }}>{r.name}</strong>
              </div>
              <span style={{ fontSize: 13, color: "var(--sm-ink-muted)" }}>{modelLabel(r.model, m)}</span>
            </a>
          ))}
        </div>
      </section>
      <aside className="sm-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function CompareListView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const href = (p: string) => localizePath(p, locale);
  return (
    <main className="sm-main">
      <section className="sm-hero">
        <h1>{m.compareTitle}</h1>
        <p className="sm-hero-sub">{m.compareSub}</p>
      </section>
      <div className="sm-grid">
        {COMPARE_PAIRS.map((p) => {
          const a = bySlug.get(p.a);
          const b = bySlug.get(p.b);
          return (
            <a key={p.slug} href={href(`/compare/${p.slug}`)} className="sm-oss-card" style={{ color: "inherit", textDecoration: "none" }}>
              <strong style={{ color: "var(--sm-ink)", fontFamily: "var(--sm-font-display)", fontSize: 17 }}>{a?.name || p.a} vs {b?.name || p.b}</strong>
              <span style={{ fontSize: 13, color: "var(--sm-ink-muted)" }}>{p.title}</span>
            </a>
          );
        })}
      </div>
    </main>
  );
}

export function CompareDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const href = (p: string) => localizePath(p, locale);
  const [slugA, slugB] = slug.split("-vs-");
  const a = bySlug.get(slugA || "");
  const b = bySlug.get(slugB || "");
  const input = { gmv: 25000, orders: 500, stores: 1, cycle: "annual" as const };
  if (!a || !b) return <CompareListView locale={locale} m={m} />;
  const ea = estimateMonthly(a, input);
  const eb = estimateMonthly(b, input);
  return (
    <main className="sm-main">
      <div style={{ marginBottom: 14 }}><a href={href("/compare")}>← {m.compareTitle}</a></div>
      <h1 style={{ fontSize: 32, marginBottom: 18 }}>{a.name} vs {b.name}</h1>
      <div className="sm-table-wrap">
        <table className="sm-table">
          <thead><tr><th>Field</th><th>{a.name}</th><th>{b.name}</th></tr></thead>
          <tbody>
            <tr><td>{m.colCategory}</td><td>{categoryLabel(a.cat, m)}</td><td>{categoryLabel(b.cat, m)}</td></tr>
            <tr><td>{m.colModel}</td><td>{modelLabel(a.model, m)}</td><td>{modelLabel(b.model, m)}</td></tr>
            <tr><td>{m.colUnit}</td><td>{unitLabel(a.model === "oss" ? "oss" : a.rate?.unit || "quote", m)}</td><td>{unitLabel(b.model === "oss" ? "oss" : b.rate?.unit || "quote", m)}</td></tr>
            <tr><td>{m.colEstMo} ($25K / 500 ord / 1 store)</td><td className="sm-mono">{ea === null ? m.modelQuote : ea === 0 ? m.freeLabel : formatMoney(ea)}</td><td className="sm-mono">{eb === null ? m.modelQuote : eb === 0 ? m.freeLabel : formatMoney(eb)}</td></tr>
            <tr><td>{m.toolPricingNote}</td><td>{a.rate?.note || a.oss?.license || "Custom quote"}</td><td>{b.rate?.note || b.oss?.license || "Custom quote"}</td></tr>
            <tr><td>{m.toolVisitPricing}</td><td><a href={a.pricingUrl} target="_blank" rel="noopener noreferrer">{a.name} →</a></td><td><a href={b.pricingUrl} target="_blank" rel="noopener noreferrer">{b.name} →</a></td></tr>
          </tbody>
        </table>
      </div>
      <aside className="sm-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function BudgetListView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const href = (p: string) => localizePath(p, locale);
  return (
    <main className="sm-main">
      <section className="sm-hero">
        <h1>{m.budgetTitle}</h1>
        <p className="sm-hero-sub">{m.budgetSub}</p>
      </section>
      <div className="sm-grid">
        {BUDGET_SCENARIOS.map((s) => {
          const r = middleRange({ gmv: s.gmv, orders: s.orders, stores: s.stores, cycle: s.cycle });
          return (
            <a key={s.slug} href={href(`/budget/${s.slug}`)} className="sm-oss-card" style={{ color: "inherit", textDecoration: "none" }}>
              <strong style={{ color: "var(--sm-ink)", fontFamily: "var(--sm-font-display)", fontSize: 16.5 }}>{s.title}</strong>
              <span style={{ fontSize: 13, color: "var(--sm-ink-muted)" }}>{s.summary}</span>
              <span className="sm-mono" style={{ marginTop: "auto", fontWeight: 600, color: "var(--sm-sage)" }}>
                {formatMoney(r.low)} – {formatMoney(r.high)}{m.perMoSuffix}
              </span>
            </a>
          );
        })}
      </div>
    </main>
  );
}

export function BudgetDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const href = (p: string) => localizePath(p, locale);
  const s = BUDGET_SCENARIOS.find((x) => x.slug === slug);
  if (!s) return <BudgetListView locale={locale} m={m} />;
  const inp = { gmv: s.gmv, orders: s.orders, stores: s.stores, cycle: s.cycle };
  const rows = items.filter((i) => i.rate !== null || i.model === "oss")
    .map((i) => ({ item: i, est: estimateMonthly(i, inp) ?? 0 }))
    .sort((a, b) => a.est - b.est);
  return (
    <main className="sm-main">
      <div style={{ marginBottom: 14 }}><a href={href("/budget")}>← {m.budgetTitle}</a></div>
      <section className="sm-hero">
        <h1>{s.title}</h1>
        <p className="sm-hero-sub">{s.summary}</p>
        <p className="sm-hero-meta">{fmt(m.toolEstAtCurrent, { gmv: s.gmv.toLocaleString("en-US"), ord: s.orders, sto: s.stores, cycle: s.cycle === "annual" ? m.cycleAnnual : m.cycleMonthly })}</p>
      </section>
      <div className="sm-table-wrap">
        <table className="sm-table">
          <thead><tr><th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colUnit}</th><th>{m.colEstMo}</th></tr></thead>
          <tbody>
            {rows.map(({ item, est }) => (
              <tr key={item.slug}>
                <td><a href={href(`/tools/${item.slug}`)} style={{ fontWeight: 600 }}>{item.name}</a></td>
                <td>{categoryLabel(item.cat, m)}</td>
                <td>{unitLabel(item.model === "oss" ? "oss" : item.rate?.unit || "quote", m)}</td>
                <td className="sm-mono">{est === 0 ? m.freeLabel : formatMoney(est)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className="sm-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function GuidesListView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const href = (p: string) => localizePath(p, locale);
  const isZh = locale === "zh" || locale === "zh-tw";
  return (
    <main className="sm-main">
      <section className="sm-hero">
        <h1>{m.guidesTitle}</h1>
        <p className="sm-hero-sub">{m.guidesSub}</p>
      </section>
      <div className="sm-two-col">
        {GUIDES.map((g) => (
          <a key={g.slug} href={href(`/guides/${g.slug}`)} className="sm-panel" style={{ color: "inherit", textDecoration: "none" }}>
            <h2 style={{ fontSize: 21, color: "var(--sm-ink)", marginBottom: 8 }}>{isZh ? g.titleZh : g.titleEn}</h2>
            <p style={{ margin: 0, color: "var(--sm-ink-muted)" }}>{isZh ? g.summaryZh : g.summaryEn}</p>
          </a>
        ))}
      </div>
    </main>
  );
}

export function GuideDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const href = (p: string) => localizePath(p, locale);
  const [doc, setDoc] = useState<GuideDoc | null>(null);
  useEffect(() => {
    void loadGuideDoc(slug, locale).then(setDoc);
  }, [slug, locale]);

  if (!doc) {
    return <main className="sm-main"><div className="sm-panel">{m.loadingText}</div></main>;
  }
  return (
    <main className="sm-main">
      <div style={{ marginBottom: 14 }}><a href={href("/guides")}>← {m.guidesTitle}</a></div>
      <article className="sm-guide-article sm-panel">
        <h1 style={{ fontSize: 30, color: "var(--sm-ink)", marginBottom: 10 }}>{doc.title}</h1>
        {doc.subtitle ? <p style={{ fontSize: 16, color: "var(--sm-ink-muted)", marginBottom: 16 }}>{doc.subtitle}</p> : null}
        {doc.disclaimer ? <div className="sm-disclaimer" style={{ marginTop: 0, marginBottom: 22 }}>{doc.disclaimer}</div> : null}
        {doc.sections.map((sec, idx) => (
          <section key={idx}>
            <h2>{sec.heading}</h2>
            {(sec.paragraphs || []).map((p, pi) => <p key={pi}>{p}</p>)}
            {sec.bullets && sec.bullets.length > 0 ? <ul>{sec.bullets.map((b, bi) => <li key={bi}>{b}</li>)}</ul> : null}
            {sec.table ? (
              <div className="sm-table-wrap" style={{ marginTop: 12 }}>
                <table className="sm-table">
                  <thead><tr>{sec.table.headers.map((h, hi) => <th key={hi}>{h}</th>)}</tr></thead>
                  <tbody>{sec.table.rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            ) : null}
          </section>
        ))}
        {doc.faqs && doc.faqs.length > 0 ? (
          <section>
            <h2>{m.guideFaq}</h2>
            {doc.faqs.map((f, fi) => (
              <div key={fi} style={{ marginBottom: 14 }}>
                <strong style={{ color: "var(--sm-ink)" }}>{f.q}</strong>
                <p style={{ marginTop: 4 }}>{f.a}</p>
              </div>
            ))}
          </section>
        ) : null}
        {doc.sources && doc.sources.length > 0 ? (
          <section>
            <h2>{m.guideSources}</h2>
            <ul>{doc.sources.map((s, si) => <li key={si}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>
          </section>
        ) : null}
      </article>
    </main>
  );
}

export function PricingView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startCheckout, startGoogleSignIn } = useShopMerganserAccount();
  const [msg, setMsg] = useState("");
  const href = (p: string) => localizePath(p, locale);

  const buyPro = async () => {
    trackEvent("checkout_started", "/pricing", locale, { plan: "pro" });
    const res = await startCheckout("pro");
    if (!res.ok) setMsg(m.buyCheckoutErr);
  };

  return (
    <main className="sm-main">
      <section className="sm-hero">
        <h1>{m.pricingTitle}</h1>
        <p className="sm-hero-sub">{m.pricingSub}</p>
      </section>
      <div className="sm-two-col">
        <div className="sm-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ fontSize: 22, color: "var(--sm-ink)" }}>{m.proTitle}</h2>
          <div className="sm-mono" style={{ fontSize: 34, fontWeight: 600, color: "var(--sm-ink)" }}>{m.proPrice}</div>
          <div style={{ fontSize: 13.5, color: "var(--sm-ink-muted)" }}>{m.proPeriod}</div>
          <p style={{ margin: 0, color: "var(--sm-ink-muted)" }}>{m.proDesc}</p>
          <ul style={{ margin: "4px 0 12px", paddingLeft: 20 }}>
            <li>{m.proF1}</li><li>{m.proF2}</li><li>{m.proF3}</li><li>{m.proF4}</li>
          </ul>
          <button type="button" className="sm-btn sm-btn-sage" onClick={buyPro}>
            {account.active ? m.proOwned : m.proCta}
          </button>
          {!account.loggedIn ? (
            <button type="button" className="sm-btn sm-btn-secondary" onClick={() => startGoogleSignIn()}>
              {m.accountSignIn}
            </button>
          ) : null}
        </div>
        <div className="sm-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ fontSize: 22, color: "var(--sm-ink)" }}>{m.featTitle}</h2>
          <div className="sm-mono" style={{ fontSize: 34, fontWeight: 600, color: "var(--sm-ink)" }}>{m.featPrice}</div>
          <div style={{ fontSize: 13.5, color: "var(--sm-ink-muted)" }}>{m.featPeriod}</div>
          <p style={{ margin: 0, color: "var(--sm-ink-muted)" }}>{m.featDesc}</p>
          <ul style={{ margin: "4px 0 12px", paddingLeft: 20 }}>
            <li>{m.featF1}</li><li>{m.featF2}</li><li>{m.featF3}</li><li>{m.featF4}</li>
          </ul>
          <a href={href("/submit")} className="sm-btn sm-btn-ink">{m.featCta}</a>
        </div>
      </div>
      {msg ? <p style={{ color: "var(--sm-terra)", marginTop: 14, fontWeight: 600 }}>{msg}</p> : null}
    </main>
  );
}

export function ExportView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startCheckout, startGoogleSignIn } = useShopMerganserAccount();
  const [msg, setMsg] = useState("");
  const buyPro = async () => {
    trackEvent("checkout_started", "/export", locale, { plan: "pro" });
    const res = await startCheckout("pro");
    if (!res.ok) setMsg(m.buyCheckoutErr);
  };
  return (
    <main className="sm-main">
      <section className="sm-hero">
        <h1>{m.exportTitle}</h1>
        <p className="sm-hero-sub">{m.exportSub}</p>
      </section>
      <div className="sm-panel" style={{ maxWidth: 620, margin: "0 auto", display: "flex", flexDirection: "column", gap: 12 }}>
        <a href="/api/export/workbook?mode=sample&gmv=25000&orders=500&stores=1&cycle=annual" className="sm-btn sm-btn-secondary">{m.exportSampleBtn}</a>
        {account.active ? (
          <a href="/api/export/workbook?mode=pro&gmv=25000&orders=500&stores=1&cycle=annual" className="sm-btn sm-btn-sage">{m.exportProBtn}</a>
        ) : (
          <button type="button" className="sm-btn sm-btn-sage" onClick={buyPro}>{m.exportBuyBtn}</button>
        )}
        {!account.loggedIn ? (
          <>
            <p style={{ margin: "6px 0 0", fontSize: 13.5, color: "var(--sm-ink-muted)" }}>{m.exportSignInHint}</p>
            <button type="button" className="sm-btn sm-btn-ink" onClick={() => startGoogleSignIn()}>{m.accountSignIn}</button>
          </>
        ) : null}
        {msg ? <p style={{ color: "var(--sm-terra)", margin: 0 }}>{msg}</p> : null}
      </div>
    </main>
  );
}

export function SubmitView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { startCheckout } = useShopMerganserAccount();
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("https://");
  const [category, setCategory] = useState("storefronts");
  const [pricingModel, setPricingModel] = useState("commercial");
  const [startingPrice, setStartingPrice] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState("");
  const [tier, setTier] = useState<"free" | "featured">("free");
  const [status, setStatus] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ toolName: name, website, category, pricingModel, startingPrice, contactEmail: email, summary, tier }),
    });
    const d = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string };
    if (!res.ok || !d.ok || !d.id) { setStatus(m.submitErr); return; }
    trackEvent("vendor_submitted", "/submit", locale, { tier });
    if (tier === "featured") {
      const ck = await startCheckout("featured", d.id);
      if (!ck.ok) setStatus(m.buyCheckoutErr);
      return;
    }
    setStatus(fmt(m.submitOk, { id: d.id }));
  };

  return (
    <main className="sm-main">
      <section className="sm-hero">
        <h1>{m.submitTitle}</h1>
        <p className="sm-hero-sub">{m.submitSub}</p>
      </section>
      <form className="sm-panel sm-form" style={{ margin: "0 auto" }} onSubmit={onSubmit}>
        <label className="sm-field"><span className="sm-field-label">{m.submitName}</span><input required className="sm-input" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="sm-field"><span className="sm-field-label">{m.submitWebsite}</span><input required type="url" className="sm-input" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
        <label className="sm-field"><span className="sm-field-label">{m.submitCategory}</span>
          <select className="sm-select" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="storefronts">{m.catStorefronts}</option>
            <option value="headless-commerce">{m.catHeadless}</option>
            <option value="b2b-wholesale">{m.catWholesale}</option>
            <option value="subscriptions-upsell">{m.catSubs}</option>
            <option value="returns-postpurchase">{m.catReturns}</option>
          </select>
        </label>
        <label className="sm-field"><span className="sm-field-label">{m.submitModel}</span>
          <select className="sm-select" value={pricingModel} onChange={(e) => setPricingModel(e.target.value)}>
            <option value="commercial">{m.modelCommercial}</option>
            <option value="freemium">{m.modelFreemium}</option>
            <option value="oss">{m.modelOss}</option>
            <option value="quote">{m.modelQuote}</option>
          </select>
        </label>
        <label className="sm-field"><span className="sm-field-label">{m.submitStarting}</span><input className="sm-input" value={startingPrice} onChange={(e) => setStartingPrice(e.target.value)} /></label>
        <label className="sm-field"><span className="sm-field-label">{m.submitEmail}</span><input required type="email" className="sm-input" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label className="sm-field"><span className="sm-field-label">{m.submitSummary}</span><textarea required className="sm-textarea" value={summary} onChange={(e) => setSummary(e.target.value)} /></label>
        <label className="sm-field"><span className="sm-field-label">Tier</span>
          <select className="sm-select" value={tier} onChange={(e) => setTier(e.target.value as "free" | "featured")}>
            <option value="free">{m.submitTierFree}</option>
            <option value="featured">{m.submitTierFeat}</option>
          </select>
        </label>
        <button type="submit" className="sm-btn sm-btn-sage">{m.submitBtn}</button>
        {status ? <p style={{ margin: 0, color: "var(--sm-ink)", fontWeight: 600 }}>{status}</p> : null}
      </form>
    </main>
  );
}

export function AccountView(props: { locale: SiteLocale; m: Messages }) {
  const { m } = props;
  const { account, startGoogleSignIn, signOut } = useShopMerganserAccount();
  const [presets, setPresets] = useState<Array<{ id: string; label: string; gmv: number; orders: number; stores: number; cycle: string }>>([]);

  useEffect(() => {
    if (!account.loggedIn) return;
    fetch("/api/presets", { credentials: "include" })
      .then((r) => r.json())
      .then((d: unknown) => {
        const p = d as { presets?: typeof presets };
        if (Array.isArray(p.presets)) setPresets(p.presets);
      })
      .catch(() => {});
  }, [account.loggedIn]);

  return (
    <main className="sm-main">
      <section className="sm-hero">
        <h1>{m.accountTitle}</h1>
        <p className="sm-hero-sub">{m.accountSub}</p>
      </section>
      <div className="sm-panel" style={{ maxWidth: 640, margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>
        {account.loggedIn ? (
          <>
            <div><strong>{m.accountSignedInAs}:</strong> {account.email}</div>
            <div><strong>{m.accountPlan}:</strong> {account.plan}</div>
            <button type="button" className="sm-btn sm-btn-secondary" onClick={signOut}>{m.accountSignOut}</button>
            <h2 style={{ fontSize: 18, color: "var(--sm-ink)", marginTop: 10 }}>{m.accountPresets}</h2>
            {presets.length === 0 ? <p style={{ margin: 0, color: "var(--sm-ink-muted)" }}>{m.accountNoPresets}</p> : (
              <ul>{presets.map((p) => <li key={p.id}>{p.label} — ${p.gmv.toLocaleString("en-US")} / {p.orders} ord / {p.stores} store ({p.cycle})</li>)}</ul>
            )}
          </>
        ) : (
          <button type="button" className="sm-btn sm-btn-sage" onClick={() => startGoogleSignIn()}>{m.accountSignIn}</button>
        )}
      </div>
    </main>
  );
}

export function StaticLegalView(props: { kind: "privacy" | "terms" | "refund" | "credits"; locale: SiteLocale; m: Messages }) {
  const { kind, locale, m } = props;
  const href = (p: string) => localizePath(p, locale);
  const title = kind === "privacy" ? m.footerPrivacy : kind === "terms" ? m.footerTerms : kind === "refund" ? m.footerRefund : m.creditsTitle;
  const body = kind === "privacy" ? m.privacyBody : kind === "terms" ? m.termsBody : kind === "refund" ? m.refundBody : m.creditsSub;
  return (
    <main className="sm-main">
      <div style={{ marginBottom: 14 }}><a href={href("/")}>← {m.backHome}</a></div>
      <div className="sm-panel" style={{ maxWidth: 760 }}>
        <h1 style={{ fontSize: 28, color: "var(--sm-ink)", marginBottom: 12 }}>{title}</h1>
        <p style={{ margin: 0, lineHeight: 1.7, color: "var(--sm-ink-muted)" }}>{body}</p>
      </div>
    </main>
  );
}
