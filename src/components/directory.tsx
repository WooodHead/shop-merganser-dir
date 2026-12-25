import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  pricedItems,
  type BillingCycle,
  type CategoryId,
} from "../lib/catalog";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";
import { trackEvent } from "../lib/telemetry";
import type { DiscoveredRepo } from "../worker/discovery";
import { useShopMerganserAccount } from "./shell";

export function DirectoryView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startCheckout } = useShopMerganserAccount();
  const [cat, setCat] = useState<"all" | CategoryId>("all");
  const [search, setSearch] = useState("");
  const [modelFilter, setModelFilter] = useState<"all" | "usd" | "freemium" | "oss" | "quote">("all");
  const [sort, setSort] = useState<"rec" | "low" | "high" | "name">("rec");
  const [view, setView] = useState<"cards" | "table">("cards");
  const [visible, setVisible] = useState(48);
  const [gmv, setGmv] = useState(25000);
  const [orders, setOrders] = useState(500);
  const [stores, setStores] = useState(1);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [selected, setSelected] = useState<string[]>([]);
  const [ossRepos, setOssRepos] = useState<DiscoveredRepo[]>([]);
  const [presetMsg, setPresetMsg] = useState("");

  useEffect(() => {
    trackEvent("directory_visit", localizePath("/", locale), locale);
    fetch("/api/discovery/items")
      .then((r) => r.json())
      .then((d: unknown) => {
        const payload = d as { items?: DiscoveredRepo[] };
        if (Array.isArray(payload.items)) setOssRepos(payload.items);
      })
      .catch(() => {});
  }, [locale]);

  const input = useMemo(() => ({ gmv, orders, stores, cycle }), [gmv, orders, stores, cycle]);
  const range = useMemo(() => middleRange(input), [input]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (modelFilter === "usd" && (!it.rate || it.model === "oss")) return false;
      if (modelFilter === "freemium" && it.model !== "freemium") return false;
      if (modelFilter === "oss" && it.model !== "oss") return false;
      if (modelFilter === "quote" && it.model !== "quote") return false;
      if (q) {
        const hay = `${it.name} ${it.slug} ${it.desc} ${it.cat} ${it.oss?.license || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const ranked = [...list];
    if (sort === "low") ranked.sort((a, b) => (estimateMonthly(a, input) ?? 9e9) - (estimateMonthly(b, input) ?? 9e9));
    else if (sort === "high") ranked.sort((a, b) => (estimateMonthly(b, input) ?? -1) - (estimateMonthly(a, input) ?? -1));
    else if (sort === "name") ranked.sort((a, b) => a.name.localeCompare(b.name));
    else {
      ranked.sort((a, b) => {
        const pa = a.rate ? 0 : a.model === "oss" ? 1 : 2;
        const pb = b.rate ? 0 : b.model === "oss" ? 1 : 2;
        return pa !== pb ? pa - pb : a.name.localeCompare(b.name);
      });
    }
    return ranked;
  }, [cat, modelFilter, search, sort, input]);

  const pageItems = filtered.slice(0, visible);
  const href = (p: string) => localizePath(p, locale);

  const toggleSelect = (slug: string) => {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length < 2 ? [...prev, slug] : [prev[1], slug],
    );
  };

  const handleSavePreset = async () => {
    if (!account.loggedIn) { setPresetMsg(m.signInRequiredPreset); return; }
    const label = `$${gmv.toLocaleString("en-US")} GMV · ${orders} ord (${cycle})`;
    const res = await fetch("/api/presets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ label, gmv, orders, stores, cycle }),
    });
    setPresetMsg(res.ok ? m.ctaSavedPreset : m.signInRequiredPreset);
    if (res.ok) trackEvent("budget_saved", "/", locale, { gmv, orders, stores });
    setTimeout(() => setPresetMsg(""), 3500);
  };

  const handleWorkbook = async () => {
    if (account.active) {
      window.location.href = `/api/export/workbook?mode=pro&gmv=${gmv}&orders=${orders}&stores=${stores}&cycle=${cycle}`;
      return;
    }
    trackEvent("checkout_started", "/", locale, { plan: "pro" });
    const res = await startCheckout("pro");
    if (!res.ok) setPresetMsg(m.buyCheckoutErr);
  };

  const badgeClass = (model: string) =>
    model === "commercial" ? "sm-badge-sage" : model === "freemium" ? "sm-badge-ink" : model === "oss" ? "sm-badge-terra" : "sm-badge-muted";

  return (
    <main className="sm-main">
      <section className="sm-hero">
        <h1>{m.heroTitle}</h1>
        <p className="sm-hero-sub">{m.heroSubtitle}</p>
        <p className="sm-hero-meta">
          <i className="ri-store-2-line" aria-hidden="true" />
          <span>{fmt(m.badgeCount, { count: items.length })}</span>
        </p>
      </section>

      <section className="sm-calc-band" aria-label="Commerce budget calculator">
        <label className="sm-field">
          <span className="sm-field-label">{m.gmvLabel}</span>
          <input type="number" min={0} max={100000000} step={5000} className="sm-input sm-mono" value={gmv} onChange={(e) => setGmv(Math.max(0, Number(e.target.value) || 0))} />
        </label>
        <label className="sm-field">
          <span className="sm-field-label">{m.ordersLabel}</span>
          <input type="number" min={0} max={1000000} step={50} className="sm-input sm-mono" value={orders} onChange={(e) => setOrders(Math.max(0, Number(e.target.value) || 0))} />
        </label>
        <label className="sm-field">
          <span className="sm-field-label">{m.storesLabel}</span>
          <input type="number" min={1} max={1000} className="sm-input sm-mono" value={stores} onChange={(e) => setStores(Math.max(1, Number(e.target.value) || 1))} />
        </label>
        <div className="sm-field">
          <span className="sm-field-label">{m.cycleLabel}</span>
          <div className="sm-seg">
            <button type="button" className={cycle === "annual" ? "is-active" : ""} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
            <button type="button" className={cycle === "monthly" ? "is-active" : ""} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
          </div>
        </div>
        <div className="sm-calc-out">
          <span className="sm-calc-caption">{m.estLabel} ({fmt(m.estRangeNote, { n: range.sampleCount })})</span>
          <div className="sm-calc-num sm-mono">{formatMoney(range.low)} – {formatMoney(range.high)}</div>
          <div className="sm-calc-btns">
            <button type="button" className="sm-btn sm-btn-sage" onClick={handleWorkbook}>{account.active ? m.exportProBtn : m.ctaWorkbook}</button>
            <button type="button" className="sm-btn sm-btn-secondary" onClick={handleSavePreset}>{m.ctaSavePreset}</button>
            <a style={{ fontSize: 13, fontWeight: 600 }} href={`/api/export/workbook?mode=sample&gmv=${gmv}&orders=${orders}&stores=${stores}&cycle=${cycle}`}>{m.ctaSample}</a>
          </div>
          {presetMsg ? <div style={{ fontSize: 12.5, color: "var(--sm-terra)", fontWeight: 600 }}>{presetMsg}</div> : null}
        </div>
      </section>

      <div className="sm-tabs" role="tablist" aria-label="Categories">
        <button type="button" role="tab" aria-selected={cat === "all"} className={`sm-tab ${cat === "all" ? "is-active" : ""}`} onClick={() => { setCat("all"); setVisible(48); }}>
          <span>{m.catAll}</span><span className="sm-tab-cnt">{items.length}</span>
        </button>
        {CATEGORIES.map((c) => (
          <button key={c} type="button" role="tab" aria-selected={cat === c} className={`sm-tab ${cat === c ? "is-active" : ""}`} onClick={() => { setCat(c); setVisible(48); }}>
            <span>{categoryLabel(c, m)}</span><span className="sm-tab-cnt">{items.filter((x) => x.cat === c).length}</span>
          </button>
        ))}
      </div>

      <div className="sm-toolbar">
        <div className="sm-search-wrap">
          <i className="ri-search-line" aria-hidden="true" />
          <input type="search" className="sm-search" placeholder={m.searchPlaceholder} value={search} onChange={(e) => { setSearch(e.target.value); setVisible(48); }} />
        </div>
        <div className="sm-toolbar-right">
          <select aria-label={m.filterAllPricing} className="sm-select" value={modelFilter} onChange={(e) => { setModelFilter(e.target.value as typeof modelFilter); setVisible(48); }}>
            <option value="all">{m.filterAllPricing}</option>
            <option value="usd">{m.filterVerifiedUsd}</option>
            <option value="freemium">{m.filterFreemium}</option>
            <option value="oss">{m.filterOss}</option>
            <option value="quote">{m.filterQuote}</option>
          </select>
          <select aria-label={m.sortRecommended} className="sm-select" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
            <option value="rec">{m.sortRecommended}</option>
            <option value="low">{m.sortLowest}</option>
            <option value="high">{m.sortHighest}</option>
            <option value="name">{m.sortName}</option>
          </select>
          <div className="sm-view-toggle">
            <button type="button" className={view === "cards" ? "is-active" : ""} onClick={() => setView("cards")}>{m.viewCards}</button>
            <button type="button" className={view === "table" ? "is-active" : ""} onClick={() => setView("table")}>{m.viewTable}</button>
          </div>
        </div>
      </div>

      <p className="sm-count-line">{fmt(m.showingCount, { shown: pageItems.length, total: filtered.length })} · {fmt(m.estRangeNote, { n: pricedItems.length })}</p>

      {pageItems.length === 0 ? (
        <div className="sm-panel" style={{ textAlign: "center" }}>
          <p style={{ color: "var(--sm-ink-muted)", marginBottom: 14 }}>{m.noResults}</p>
          <button type="button" className="sm-btn sm-btn-secondary" onClick={() => { setCat("all"); setModelFilter("all"); setSearch(""); }}>{m.resetFilters}</button>
        </div>
      ) : view === "cards" ? (
        <div className="sm-grid">
          {pageItems.map((it) => {
            const est = estimateMonthly(it, input);
            return (
              <article key={it.slug} className="sm-card">
                <img src={previewPath(it.slug)} alt={`${it.name} preview`} className="sm-card-img" loading="lazy" />
                <div className="sm-card-body">
                  <div className="sm-card-top">
                    <img src={logoPath(it.slug)} alt="" className="sm-logo" loading="lazy" />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <a href={href(`/tools/${it.slug}`)} className="sm-card-name">{it.name}</a>
                      <span className="sm-card-cat">{categoryLabel(it.cat, m)}</span>
                    </div>
                  </div>
                  <p className="sm-card-desc">{it.desc}</p>
                  <div className="sm-card-price">
                    <span className={`sm-badge ${badgeClass(it.model)}`}>{modelLabel(it.model, m)}</span>
                    <span className="sm-card-est">{est === null ? m.modelQuote : est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`}</span>
                  </div>
                  <div className="sm-card-foot">
                    <label className="sm-check-label">
                      <input type="checkbox" checked={selected.includes(it.slug)} onChange={() => toggleSelect(it.slug)} />
                      <span>{m.btnCompare}</span>
                    </label>
                    <a href={href(`/tools/${it.slug}`)}>{m.btnDetails} →</a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="sm-table-wrap">
          <table className="sm-table">
            <thead>
              <tr>
                <th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colModel}</th>
                <th>{m.colUnit}</th><th>{m.colRate}</th><th>{m.colEstMo}</th><th>{m.colAction}</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((it) => {
                const est = estimateMonthly(it, input);
                const r = it.rate;
                const rateTxt = r
                  ? `${formatMoney(cycle === "annual" ? r.annualMonthly : r.monthlyRate)}${r.gmvPct ? ` + ${r.gmvPct}%` : ""}`
                  : it.oss ? it.oss.license : "—";
                return (
                  <tr key={it.slug}>
                    <td>
                      <div className="sm-plat-row">
                        <img src={logoPath(it.slug)} alt="" className="sm-logo" loading="lazy" />
                        <a href={href(`/tools/${it.slug}`)}>{it.name}</a>
                      </div>
                    </td>
                    <td>{categoryLabel(it.cat, m)}</td>
                    <td><span className={`sm-badge ${badgeClass(it.model)}`}>{modelLabel(it.model, m)}</span></td>
                    <td>{unitLabel(it.model === "oss" ? "oss" : r?.unit || "quote", m)}</td>
                    <td className="sm-mono">{rateTxt}</td>
                    <td className="sm-mono" style={{ fontWeight: 600 }}>{est === null ? m.modelQuote : est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`}</td>
                    <td><a href={href(`/tools/${it.slug}`)}>{m.btnDetails}</a></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > visible ? (
        <div className="sm-load-more">
          <button type="button" className="sm-btn sm-btn-secondary" onClick={() => setVisible((v) => v + 48)}>
            {fmt(m.loadMore, { remaining: filtered.length - visible })}
          </button>
        </div>
      ) : null}

      {ossRepos.length > 0 ? (
        <section className="sm-oss-section">
          <div className="sm-section-head">
            <h2>{m.ossSectionTitle}</h2>
            <p>{m.ossSectionSub}</p>
          </div>
          <div className="sm-grid">
            {ossRepos.map((repo) => (
              <div key={repo.slug} className="sm-oss-card">
                <div className="sm-oss-top">
                  <strong style={{ color: "var(--sm-ink)" }}>{repo.name}</strong>
                  <span className="sm-badge sm-badge-terra">{repo.license}</span>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--sm-ink-muted)" }}>{repo.description}</p>
                <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "var(--sm-ink-muted)" }}>
                  <span className="sm-mono">{repo.stars.toLocaleString("en-US")} {m.starsLabel}</span>
                  <a href={repo.githubUrl} target="_blank" rel="noopener noreferrer">{m.openRepo} →</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <aside className="sm-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>

      {selected.length > 0 ? (
        <div className="sm-compare-bar" role="status">
          <span>{fmt(m.compareBarSelected, { n: selected.length })}</span>
          {selected.length === 2 ? (
            <a href={href(`/compare/${selected[0]}-vs-${selected[1]}`)} className="sm-btn sm-btn-sage" style={{ padding: "6px 12px" }}>{m.compareBarOpen}</a>
          ) : null}
          <button type="button" className="sm-btn sm-btn-secondary" style={{ padding: "6px 12px" }} onClick={() => setSelected([])}>{m.compareBarClear}</button>
        </div>
      ) : null}
    </main>
  );
}
