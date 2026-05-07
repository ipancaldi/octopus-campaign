// Software page refresh — section copy + CTAs
function SoftwarePageRefresh() {
  return (
    <div style={{ width: 1280, fontFamily: 'Inter, system-ui, sans-serif', background: '#101828', color: '#D0D5DD', borderRadius: 12, overflow: 'hidden', border: '1px solid #344054' }}>
      <div style={{ height: 56, padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1D2939' }}>
        <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 20 }} alt="disguise" />
        <div style={{ fontSize: 12, color: '#667085', display: 'flex', gap: 24 }}>
          <span style={{ color: '#FFFFFF' }}>Software</span><span>Hardware</span><span>Learn</span><span>News</span><span>Support</span>
        </div>
        <a href="#" className="btn btn--ghost" style={{ padding: '8px 14px', fontSize: 12 }}>Sign in</a>
      </div>

      {/* New band: myDisguise refresh */}
      <div style={{ position: 'relative', padding: '72px 64px', borderBottom: '1px solid #1D2939', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: -120, top: -80, width: 560, height: 560, background: 'radial-gradient(circle at center, rgba(255,109,240,0.18), transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}>
          <div>
            <span className="chip chip--magenta">New · for existing customers</span>
            <h1 style={{ margin: '20px 0 0', fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 72, lineHeight: 1.02, letterSpacing: '-0.025em', color: '#FFFFFF' }}>
              Manage your<br/>Disguise from<br/><span style={{ fontWeight: 400, color: 'var(--accent-magenta)' }}>one place.</span>
            </h1>
            <p style={{ marginTop: 24, fontSize: 18, lineHeight: 1.55, color: '#D0D5DD', maxWidth: 520 }}>
              myDisguise is the new self-service portal for every license, subscription, download and training course tied to your account.
            </p>
            <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
              <a href="#" className="btn btn--primary" style={{ padding: '14px 22px' }}>Open myDisguise <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span></a>
              <a href="#" className="btn btn--ghost" style={{ padding: '14px 22px' }}>Watch the 2-min tour</a>
            </div>
          </div>
          {/* Mock screenshot card */}
          <div style={{ background: '#1D2939', border: '1px solid #344054', borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--elev-3)' }}>
            <div style={{ height: 36, background: '#0A0F1B', display: 'flex', alignItems: 'center', gap: 6, padding: '0 14px', borderBottom: '1px solid #344054' }}>
              <div style={{ width: 10, height: 10, borderRadius: 5, background: '#344054' }} />
              <div style={{ width: 10, height: 10, borderRadius: 5, background: '#344054' }} />
              <div style={{ width: 10, height: 10, borderRadius: 5, background: '#344054' }} />
              <div style={{ marginLeft: 16, fontSize: 11, color: '#667085' }}>my.disguise.one / dashboard</div>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ fontSize: 11, color: '#98A2B3', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Welcome back, Igor</div>
              <div style={{ marginTop: 4, fontFamily: 'Aeonik, sans-serif', fontSize: 24, fontWeight: 500, color: '#FFFFFF' }}>My Workspace</div>
              <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  ['Designer Pro', '4 / 6 seats', 'magenta'],
                  ['RenderStream', '2 / 2 seats', 'magenta'],
                  ['Mapping Matter 2', '1 / 1 seat', 'magenta'],
                  ['Disguise Learn', '3 in progress', 'yellow'],
                ].map(([n, m, c]) => (
                  <div key={n} style={{ background: '#101828', border: '1px solid #344054', borderRadius: 8, padding: 14 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: `var(--accent-${c})`, transform: 'rotate(45deg)' }} />
                    <div style={{ marginTop: 10, fontSize: 13, color: '#FFFFFF', fontWeight: 600 }}>{n}</div>
                    <div style={{ fontSize: 11, color: '#98A2B3', marginTop: 2 }}>{m}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16, padding: 14, background: '#101828', border: '1px solid #344054', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 12, color: '#D0D5DD' }}>Designer Pro renews in 18 days</div>
                <span className="chip chip--orange" style={{ fontSize: 10 }}>Action</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Three feature columns */}
      <div style={{ padding: '64px 64px 80px' }}>
        <div style={{ fontSize: 11, color: '#98A2B3', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>What's inside</div>
        <h2 style={{ margin: '12px 0 0', fontFamily: 'Aeonik, sans-serif', fontWeight: 400, fontSize: 40, color: '#FFFFFF', maxWidth: 720, letterSpacing: '-0.015em' }}>
          The boring parts of owning Disguise — finally in one quiet view.
        </h2>
        <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {[
            { icon: 'inventory_2', accent: 'magenta', title: 'Licenses & seats', body: 'Every product, every seat, every operator. Assign, reassign and transfer in seconds — across any size of fleet.', cta: 'See your licenses' },
            { icon: 'autorenew', accent: 'green', title: 'Renewals & billing', body: 'Forecast expiries, download invoices, change billing details. No more morning-of-show surprises.', cta: 'Manage subscriptions' },
            { icon: 'school', accent: 'yellow', title: 'Training & certificates', body: 'Disguise Learn lives inside the portal. Track progress, hand certificates to clients, plan the next course.', cta: 'Open Learn' },
          ].map(c => (
            <div key={c.title} style={{ padding: 28, background: '#1D2939', border: '1px solid #344054', borderRadius: 12 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 28, color: `var(--accent-${c.accent})` }}>{c.icon}</span>
              <div style={{ marginTop: 24, fontFamily: 'Aeonik, sans-serif', fontSize: 24, fontWeight: 500, color: '#FFFFFF' }}>{c.title}</div>
              <p style={{ marginTop: 12, fontSize: 14, lineHeight: 1.55, color: '#98A2B3' }}>{c.body}</p>
              <a href="#" style={{ marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 6, color: `var(--accent-${c.accent})`, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>{c.cta} <span className="material-symbols-outlined" style={{ fontSize: 16 }}>arrow_forward</span></a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
window.SoftwarePageRefresh = SoftwarePageRefresh;
