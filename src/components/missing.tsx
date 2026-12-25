export function MissingPage() {
  return (
    <main className="sm-main" style={{ textAlign: "center", paddingTop: 72 }}>
      <div className="sm-panel" style={{ maxWidth: 460, margin: "0 auto" }}>
        <h1 style={{ fontSize: 28, color: "var(--sm-ink)", marginBottom: 12 }}>Page not found</h1>
        <p style={{ color: "var(--sm-ink-muted)", marginBottom: 20 }}>The requested page does not exist on ShopMerganser.</p>
        <a href="/" className="sm-btn sm-btn-sage">Return to directory</a>
      </div>
    </main>
  );
}
