// News article — disguise.one editorial layout
function NewsArticle() {
  return (
    <div style={{ width: 1100, fontFamily: 'Inter, system-ui, sans-serif', background: '#101828', color: '#D0D5DD', borderRadius: 12, overflow: 'hidden', border: '1px solid #344054' }}>
      <div style={{ height: 56, padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1D2939' }}>
        <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 20 }} alt="disguise" />
        <div style={{ fontSize: 12, color: '#667085', display: 'flex', gap: 24 }}>
          <span>Software</span><span>Hardware</span><span>Learn</span><span style={{ color: '#FFFFFF' }}>News</span><span>Support</span>
        </div>
      </div>
      <div style={{ position: 'relative', height: 440, background: `#000 url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(16,24,40,1) 0%, rgba(0,0,0,0.0) 55%)' }} />
        <div style={{ position: 'absolute', left: 56, bottom: 36, right: 56 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
            <span className="chip chip--magenta">Product</span>
            <span style={{ fontSize: 12, color: '#98A2B3' }}>30 June 2026 · 3 min read</span>
          </div>
          <h1 style={{ margin: 0, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 56, lineHeight: 1.05, letterSpacing: '-0.025em', color: '#FFFFFF', maxWidth: 820 }}>
            One quiet place for every Disguise tool you own.
          </h1>
        </div>
      </div>
      <div style={{ padding: '48px 56px', display: 'grid', gridTemplateColumns: '180px 1fr', gap: 56 }}>
        <div style={{ fontSize: 12, color: '#98A2B3' }}>
          <div style={{ color: 'var(--accent-magenta)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Author</div>
          <div style={{ marginTop: 6, color: '#FFFFFF', fontWeight: 600, fontSize: 14 }}>Phivos Christou</div>
          <div style={{ marginTop: 2 }}>Product Marketing</div>
          <div style={{ marginTop: 24, color: 'var(--accent-magenta)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Share</div>
          <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
            {['link','mail','share'].map(i => <span key={i} className="material-symbols-outlined" style={{ fontSize: 18, color: '#98A2B3' }}>{i}</span>)}
          </div>
        </div>
        <div style={{ fontSize: 17, lineHeight: 1.65, color: '#D0D5DD' }}>
          <p style={{ margin: 0, fontSize: 22, lineHeight: 1.5, color: '#FFFFFF', fontWeight: 400 }}>
            Today we're opening myDisguise — a self-service portal for existing customers — to manage every Disguise purchase, subscription, license and training course from one place.
          </p>
          <p style={{ marginTop: 24 }}>
            For most teams, the Disguise toolset has grown alongside the work. A Designer Pro seat here. An X1 added for the broadcast tour. RenderStream for the virtual production stage. Mapping Matter for the projection install. Cloud storage for the rendered plates. Each of those purchases lived in its own thread — usually an email, sometimes a PDF, occasionally a spreadsheet maintained by whoever's still around.
          </p>
          <p style={{ marginTop: 16 }}>
            myDisguise is the answer to a question we kept hearing: <em>"can I just see what I have?"</em> The portal pulls every product, license, renewal and certificate tied to your account into one calm view. Assigning a seat to a new operator takes a few seconds. Reassigning it when the show wraps takes the same. Renewals, receipts and download links live where you'd expect them to live.
          </p>
          <p style={{ marginTop: 16 }}>
            Disguise Learn is in there too. Your training history, your team's progress, the next course in the path — surfaced in the same place you manage everything else, so onboarding a new operator stops being a thread of forwarded links.
          </p>
          <h2 style={{ margin: '32px 0 16px', fontFamily: 'Aeonik, sans-serif', fontWeight: 500, fontSize: 28, color: '#FFFFFF' }}>Built for fleets, friendly to solo operators.</h2>
          <p style={{ margin: 0 }}>
            Rental houses and studios running ten or a hundred licenses get fleet-level controls — bulk assignment, transfer history, expiry forecasting. Solo designers and small studios get the simpler version of the same view, no setup required. The portal scales to whichever shape your team is today.
          </p>
          <p style={{ marginTop: 16 }}>
            Nothing changes about how Designer, X1, RenderStream or Mapping Matter work. The shows you build today build the same way tomorrow. What changes is the paperwork around them.
          </p>
          <p style={{ marginTop: 16 }}>
            myDisguise is rolling out to all existing customers from today. Sign in with the email tied to your account at <span style={{ color: 'var(--accent-magenta)' }}>my.disguise.one</span> — and tell us what's missing. We're listening.
          </p>
          <div style={{ marginTop: 40, padding: 24, background: '#1D2939', border: '1px solid #344054', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ color: '#FFFFFF', fontWeight: 600, fontSize: 16 }}>Open myDisguise</div>
              <div style={{ fontSize: 13, color: '#98A2B3', marginTop: 4 }}>Sign in with your existing customer email.</div>
            </div>
            <a href="#" className="btn btn--primary">Sign in <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span></a>
          </div>
        </div>
      </div>
    </div>
  );
}
window.NewsArticle = NewsArticle;
