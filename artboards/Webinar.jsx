// Webinar invitation — email + landing page side by side
function WebinarEmail() {
  return (
    <div style={{ width: 600, fontFamily: 'Inter, system-ui, sans-serif', background: '#101828', color: '#D0D5DD', borderRadius: 12, overflow: 'hidden', border: '1px solid #344054' }}>
      <div style={{ padding: '10px 24px', background: '#0A0F1B', fontSize: 11, color: '#667085', display: 'flex', justifyContent: 'space-between' }}>
        <span>Subject — A 20-minute walkthrough of myDisguise</span>
        <span>Preheader — Live · Q&A · 9 Jul, 4pm BST</span>
      </div>
      <div style={{ padding: '20px 32px', borderBottom: '1px solid #1D2939', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 22 }} alt="disguise" />
        <span style={{ fontSize: 11, color: '#667085', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Live session</span>
      </div>

      {/* Big "ticket" panel */}
      <div style={{ margin: 24, borderRadius: 12, overflow: 'hidden', border: '1px solid #344054', background: '#1D2939' }}>
        <div style={{ position: 'relative', height: 220, background: `#000 url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(29,41,57,1) 0%, rgba(0,0,0,0.0) 65%)' }} />
          <span className="chip chip--green" style={{ position: 'absolute', top: 16, left: 16 }}>Webinar · Live</span>
          <div style={{ position: 'absolute', left: 20, bottom: 16, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 30, lineHeight: 1.1, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
            A guided tour<br/>of <span style={{ color: 'var(--accent-magenta)', fontWeight: 400 }}>myDisguise</span>.
          </div>
        </div>
        <div style={{ padding: 20, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
          {[
            ['event', 'Thu 9 Jul'],
            ['schedule', '4:00 pm BST'],
            ['timer', '20 min + Q&A'],
          ].map(([icon, txt]) => (
            <div key={txt} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="material-symbols-outlined" style={{ color: 'var(--accent-green)', fontSize: 20 }}>{icon}</span>
              <span style={{ fontSize: 13, color: '#FFFFFF', fontWeight: 500 }}>{txt}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 32px 8px' }}>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55 }}>Cam from product walks through the new portal — license assignment, renewals, training, and a few smaller wins worth knowing about. Bring your awkward questions.</p>
      </div>
      <div style={{ padding: '24px 32px 32px' }}>
        <a href="#" className="btn btn--primary" style={{ width: '100%', padding: '16px 20px', fontSize: 15 }}>
          Save my seat
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
        </a>
        <div style={{ marginTop: 12, fontSize: 12, color: '#98A2B3' }}>Can't make it? Register anyway — we'll send the recording.</div>
      </div>
      <div style={{ borderTop: '1px solid #1D2939', padding: '16px 32px', background: '#0A0F1B', fontSize: 11, color: '#667085' }}>disguise · London</div>
    </div>
  );
}

function WebinarLanding() {
  return (
    <div style={{ width: 1200, height: 760, fontFamily: 'Inter, system-ui, sans-serif', background: '#101828', color: '#D0D5DD', borderRadius: 12, overflow: 'hidden', border: '1px solid #344054' }}>
      {/* Top nav */}
      <div style={{ height: 64, padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1D2939', background: 'rgba(16,24,40,0.7)', backdropFilter: 'blur(20px)' }}>
        <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 22 }} alt="disguise" />
        <div style={{ display: 'flex', gap: 24, fontSize: 14, color: '#98A2B3' }}>
          <span>Software</span><span>Hardware</span><span>Learn</span><span style={{ color: '#FFFFFF' }}>Events</span><span>Support</span>
        </div>
        <a href="#" className="btn btn--ghost" style={{ padding: '10px 16px', fontSize: 13 }}>Sign in</a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', height: 'calc(760px - 64px)' }}>
        {/* Left: copy + form */}
        <div style={{ padding: '64px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span className="chip chip--magenta" style={{ alignSelf: 'flex-start' }}>Live · 9 July 2026</span>
          <h1 style={{ margin: '20px 0 0', fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 64, lineHeight: 1.05, color: '#FFFFFF', letterSpacing: '-0.025em' }}>
            A guided tour of <span style={{ color: 'var(--accent-magenta)', fontWeight: 400 }}>myDisguise</span>.
          </h1>
          <p style={{ marginTop: 20, fontSize: 17, lineHeight: 1.55, color: '#D0D5DD', maxWidth: 480 }}>
            Twenty minutes with Cam from product. License assignment, renewals, training, and the workflows we built for fleet operators. Q&A after.
          </p>

          <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
            <input placeholder="work@studio.com" style={{ flex: 1, padding: '14px 16px', background: '#1D2939', border: '1px solid #344054', borderRadius: 8, color: '#FFFFFF', fontSize: 14, fontFamily: 'inherit' }} />
            <a href="#" className="btn btn--primary" style={{ padding: '14px 22px' }}>
              Save my seat
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </a>
          </div>
          <div style={{ marginTop: 12, fontSize: 12, color: '#667085' }}>We'll send the recording even if you can't make it live.</div>

          <div style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid #1D2939', display: 'grid', gridTemplateColumns: 'repeat(3, auto)', gap: 32 }}>
            {[
              ['event', 'Thu 9 July'],
              ['schedule', '4:00 pm BST'],
              ['timer', '20 min + Q&A'],
            ].map(([icon, txt]) => (
              <div key={txt} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--accent-green)', fontSize: 22 }}>{icon}</span>
                <span style={{ fontSize: 14, color: '#FFFFFF', fontWeight: 500 }}>{txt}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: agenda */}
        <div style={{ padding: 32, background: 'linear-gradient(180deg, #0A0F1B 0%, #101828 100%)', borderLeft: '1px solid #1D2939', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ background: '#1D2939', border: '1px solid #344054', borderRadius: 12, padding: 28 }}>
            <div style={{ fontSize: 11, color: 'var(--accent-magenta)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>Agenda</div>
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column' }}>
              {[
                ['00:00', 'Why we built myDisguise'],
                ['02:00', 'Your dashboard, top to bottom'],
                ['07:00', 'License assignment for fleets'],
                ['12:00', 'Renewals, receipts and seats'],
                ['16:00', 'Disguise Learn inside the portal'],
                ['20:00', 'Live Q&A — bring everything'],
              ].map(([t, label], i) => (
                <div key={t} style={{ display: 'flex', gap: 16, padding: '14px 0', borderTop: i ? '1px solid #344054' : 'none', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 12, color: '#667085', width: 48 }}>{t}</span>
                  <span style={{ fontSize: 14, color: '#FFFFFF' }}>{label}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid #344054', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6DF0, #8200E8)' }} />
              <div>
                <div style={{ fontSize: 13, color: '#FFFFFF', fontWeight: 600 }}>Cam Whitfield</div>
                <div style={{ fontSize: 12, color: '#98A2B3' }}>Product · myDisguise</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
window.WebinarEmail = WebinarEmail;
window.WebinarLanding = WebinarLanding;
