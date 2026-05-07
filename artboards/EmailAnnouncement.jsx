// Announcement email — HTML version. 600px wide, dark theme.
function EmailAnnouncement() {
  const wrap = { width: 600, fontFamily: 'Inter, system-ui, sans-serif', background: '#101828', color: '#D0D5DD', borderRadius: 12, overflow: 'hidden', border: '1px solid #344054' };
  return (
    <div style={wrap}>
      {/* Preheader strip */}
      <div style={{ padding: '10px 24px', background: '#0A0F1B', fontSize: 11, color: '#667085', letterSpacing: '0.04em', display: 'flex', justifyContent: 'space-between' }}>
        <span>Subject — A simpler home for your Disguise tools</span>
        <span>Preheader — One place. Every license. Less paperwork.</span>
      </div>

      {/* Header */}
      <div style={{ padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1D2939' }}>
        <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 22 }} alt="disguise" />
        <span style={{ fontSize: 11, color: '#667085', letterSpacing: '0.06em', textTransform: 'uppercase' }}>For customers</span>
      </div>

      {/* Hero */}
      <div style={{ position: 'relative', height: 340, background: `#000000 url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.0) 55%)' }} />
        <div style={{ position: 'absolute', left: 32, bottom: 24, right: 32 }}>
          <span className="chip chip--magenta" style={{ marginBottom: 14 }}>Now available</span>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 44, lineHeight: 1.05, color: '#FFFFFF', letterSpacing: '-0.02em', marginTop: 12 }}>
            Meet <span style={{ color: 'var(--accent-magenta)', fontWeight: 400 }}>myDisguise</span>.
          </div>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 44, lineHeight: 1.05, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
            Your tools. Your licenses. One place.
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '32px' }}>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55, color: '#D0D5DD' }}>
          Hi Igor,
        </p>
        <p style={{ margin: '16px 0 0', fontSize: 16, lineHeight: 1.55, color: '#D0D5DD' }}>
          Managing your Designer, X1, RenderStream and Mapping Matter setup just got quieter.
          <strong style={{ color: '#FFFFFF', fontWeight: 600 }}> myDisguise</strong> brings every purchase, subscription, license and training course you own into a single, calm portal — so you can spend less time chasing receipts and more time shipping shows.
        </p>

        {/* Feature row */}
        <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          {[
            ['inventory_2', 'See everything you own'],
            ['vpn_key', 'Assign licenses in seconds'],
            ['school', 'Resume training where you left off'],
          ].map(([icon, label]) => (
            <div key={label} style={{ background: '#1D2939', border: '1px solid #344054', borderRadius: 8, padding: 14 }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--accent-magenta)', fontSize: 20 }}>{icon}</span>
              <div style={{ marginTop: 10, fontSize: 13, fontWeight: 600, color: '#FFFFFF', lineHeight: 1.3 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a href="#" className="btn btn--primary" style={{ marginTop: 28, width: '100%', padding: '16px 20px', fontSize: 15 }}>
          Open myDisguise
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
        </a>

        <div style={{ marginTop: 16, fontSize: 12, color: '#98A2B3', lineHeight: 1.5 }}>
          Sign in with the email tied to your existing customer account. Nothing changes about how your products work — just how you manage them.
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: '1px solid #1D2939', padding: '20px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0A0F1B' }}>
        <div style={{ fontSize: 11, color: '#667085' }}>disguise · 87 Notting Hill Gate, London W11 3JZ</div>
        <div style={{ display: 'flex', gap: 16, fontSize: 11, color: '#98A2B3' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Preferences</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Unsubscribe</a>
        </div>
      </div>
    </div>
  );
}
window.EmailAnnouncement = EmailAnnouncement;
