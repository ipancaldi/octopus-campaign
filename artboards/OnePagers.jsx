// Two one-pager options. Replaces the onboarding sequence slot.
// Both A4-ish portrait — printable, hand-out / PDF style.
// 1) Editorial light — white, hero KV, structured copy
// 2) Spec sheet dark — for ops/IT — what it is, what it isn't, how to access

function OnePagerEditorial() {
  return (
    <div style={{ width: 794, height: 1123, position: 'relative', background: '#FFFFFF', color: '#101828', fontFamily: 'Inter, system-ui, sans-serif', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '40px 56px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <img src={window.__assets('brandos/logo-landscape-dark.svg')} style={{ height: 24 }} alt="disguise" />
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>One-pager · myDisguise</div>
      </div>

      {/* Hero */}
      <div style={{ margin: '32px 56px 0', height: 320, borderRadius: 6, background: `#000 url(${window.__assets('brandos/kv-octopus.png')}) center/cover`, position: 'relative' }}>
        <div style={{ position: 'absolute', left: 28, bottom: 24, right: 28 }}>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>For existing customers · rolling out now</div>
        </div>
      </div>

      {/* Headline */}
      <div style={{ padding: '40px 56px 0' }}>
        <h1 style={{ margin: 0, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 56, lineHeight: 1.0, letterSpacing: '-0.025em', color: '#101828' }}>
          A quiet home for everything you own from us.
        </h1>
        <p style={{ marginTop: 20, fontSize: 16, lineHeight: 1.6, color: '#475467', maxWidth: 540 }}>
          myDisguise is the new self-service portal for every Disguise customer. One sign-in, every license, renewal and training course — finally in the same view.
        </p>
      </div>

      {/* Three columns of copy */}
      <div style={{ padding: '48px 56px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
        {[
          ['What you see', 'Designer, X1, RenderStream, Mapping Matter, Cloud — every seat your account owns, pulled into one dashboard. Pre-loaded on first sign-in.'],
          ['What you do', 'Assign and reassign seats. Forecast renewals. Download invoices. Pick training back up. Hand certificates to clients. Five tabs, no spreadsheet.'],
          ['What stays the same', 'How your products work. Your contracts. Your support routes. myDisguise replaces the paperwork around them — not the things themselves.'],
        ].map(([t, b]) => (
          <div key={t}>
            <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>{t}</div>
            <p style={{ marginTop: 10, fontSize: 13, lineHeight: 1.55, color: '#344054' }}>{b}</p>
          </div>
        ))}
      </div>

      {/* CTA strip */}
      <div style={{ position: 'absolute', left: 56, right: 56, bottom: 56, padding: '20px 24px', background: '#101828', color: '#FFFFFF', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Open your portal</div>
          <div style={{ fontFamily: 'IBM Plex Mono, ui-monospace, monospace', fontSize: 12, color: 'var(--accent-magenta)', marginTop: 2, letterSpacing: '0.04em' }}>my.disguise.one</div>
        </div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>Sign in with the email tied to your account.</div>
      </div>
    </div>
  );
}

function OnePagerSpec() {
  const rows = [
    ['Audience', 'All existing Disguise customers. No new contract required.'],
    ['Authentication', 'Sign in with the email already tied to your account. SSO support arrives Q3.'],
    ['Inventory', 'Designer Pro, Designer Starter, X1, RenderStream, Mapping Matter, Cloud, Disguise Learn — all surfaced in one view.'],
    ['Permissions', 'Owner, Admin, Operator. Assign at workspace or per-seat level.'],
    ['Renewals', '90 / 30 / 7-day forecasts on every active subscription. Email + in-app.'],
    ['Audit log', 'All seat moves, downloads, renewal changes are logged for 24 months.'],
    ['Data residency', 'EU-West (London) and US-East (Virginia). Choose at first sign-in.'],
    ['Training', 'Disguise Learn lives inside the portal — progress, certificates, paths.'],
  ];
  return (
    <div style={{ width: 794, height: 1123, position: 'relative', background: '#0A0F1B', color: '#D0D5DD', fontFamily: 'Inter, system-ui, sans-serif', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '40px 56px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 24 }} alt="disguise" />
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>Specification · For ops &amp; IT</div>
      </div>

      <div style={{ padding: '36px 56px 0' }}>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>One-pager · v1.0 · May 2026</div>
        <h1 style={{ margin: '14px 0 0', fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 52, lineHeight: 1.05, letterSpacing: '-0.025em', color: '#FFFFFF' }}>
          myDisguise — what's in the box.
        </h1>
        <p style={{ marginTop: 16, fontSize: 14, lineHeight: 1.55, color: '#98A2B3', maxWidth: 580 }}>
          For the people who'll evaluate, deploy and govern this on behalf of their organisation. The short version of every question we've been asked so far.
        </p>
      </div>

      {/* Spec table */}
      <div style={{ padding: '36px 56px 0' }}>
        {rows.map(([k, v], i) => (
          <div key={k} style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 24, padding: '14px 0', borderTop: '1px solid #1D2939' }}>
            <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 500, fontSize: 13, color: '#FFFFFF' }}>{k}</div>
            <div style={{ fontSize: 13, color: '#D0D5DD', lineHeight: 1.5 }}>{v}</div>
          </div>
        ))}
      </div>

      {/* What it is / isn't */}
      <div style={{ padding: '32px 56px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ padding: 20, border: '1px solid #1D2939', borderRadius: 8, background: 'rgba(255,109,240,0.04)' }}>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>What it is</div>
          <ul style={{ margin: '12px 0 0', paddingLeft: 18, fontSize: 12, lineHeight: 1.7, color: '#D0D5DD' }}>
            <li>A management layer for your account</li>
            <li>The single place to see &amp; assign seats</li>
            <li>Where Disguise Learn now lives</li>
          </ul>
        </div>
        <div style={{ padding: 20, border: '1px solid #1D2939', borderRadius: 8 }}>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#98A2B3' }}>What it isn't</div>
          <ul style={{ margin: '12px 0 0', paddingLeft: 18, fontSize: 12, lineHeight: 1.7, color: '#98A2B3' }}>
            <li>A replacement for your asset DB</li>
            <li>A creative tool — Designer is unchanged</li>
            <li>A new contract or pricing change</li>
          </ul>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: 'absolute', left: 56, right: 56, bottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#667085', borderTop: '1px solid #1D2939', paddingTop: 16 }}>
        <span>For technical questions · solutions@disguise.one</span>
        <span style={{ fontFamily: 'IBM Plex Mono, ui-monospace, monospace', letterSpacing: '0.04em' }}>my.disguise.one</span>
      </div>
    </div>
  );
}

window.OnePagerEditorial = OnePagerEditorial;
window.OnePagerSpec = OnePagerSpec;
