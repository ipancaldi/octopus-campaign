// 2 additional webinar invitation variations — based on Figma templates:
// V2 → "Speaker portrait + dark headline" (from Introduction-1-1 / Filmart_Votion)
// V3 → "Quote 16-9 V1" — speaker quote pull style + ticket strip below

// V2 — Speaker-led 1:1 invite with framed circular portrait + black title block (Filmart-style)
function WebinarInviteV2() {
  return (
    <div style={{ width: 720, fontFamily: 'Inter, system-ui, sans-serif', background: '#FFFFFF', borderRadius: 12, overflow: 'hidden', border: '1px solid #E4E7EC' }}>
      {/* Top — gradient half with speaker portrait, like Filmart */}
      <div style={{ position: 'relative', height: 460, background: 'linear-gradient(135deg, #6BFFDA 0%, #ADFF8E 60%, #FCFF34 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 320, height: 320, borderRadius: '50%', overflow: 'hidden', background: '#1D2939', boxShadow: '0 24px 60px rgba(0,0,0,0.25)' }}>
          <img src="brandos/img-production-1.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
        </div>
        <div style={{ position: 'absolute', left: 32, top: 28 }}>
          <img src={window.__assets('brandos/logo-landscape-dark.svg')} style={{ height: 28 }} alt="disguise" />
        </div>
        <div style={{ position: 'absolute', right: 32, bottom: 28, textAlign: 'right' }}>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 18, color: '#101828' }}>Cam Whitfield</div>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 400, fontSize: 14, color: '#101828' }}>Product Manager</div>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 14, color: '#101828', marginTop: 2 }}>disguise · myDisguise</div>
        </div>
      </div>

      {/* Bottom — Aeonik headline on black */}
      <div style={{ padding: '40px 40px 36px', background: '#101828', color: '#FFFFFF' }}>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 44, lineHeight: 1.05, letterSpacing: '-0.025em' }}>
          A guided tour of <span style={{ color: 'var(--accent-magenta)', fontWeight: 400 }}>myDisguise</span>, with the people who built it.
        </div>
        <div style={{ marginTop: 26, display: 'flex', gap: 36, fontFamily: 'Aeonik, sans-serif' }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-green)', fontWeight: 700 }}>Live</div>
            <div style={{ marginTop: 6, fontSize: 18, color: '#FFFFFF', fontWeight: 500 }}>Thu 9 Jul, 4 pm BST</div>
          </div>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-green)', fontWeight: 700 }}>Length</div>
            <div style={{ marginTop: 6, fontSize: 18, color: '#FFFFFF', fontWeight: 500 }}>20 min + Q&A</div>
          </div>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--accent-green)', fontWeight: 700 }}>Place</div>
            <div style={{ marginTop: 6, fontSize: 18, color: '#FFFFFF', fontWeight: 500 }}>Online · Zoom</div>
          </div>
        </div>
        <a href="#" className="btn btn--primary" style={{ marginTop: 30, padding: '16px 24px', fontSize: 15 }}>
          Save my seat
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
        </a>
        <div style={{ marginTop: 14, fontSize: 12, color: '#98A2B3' }}>Recording sent to all registrants. Ask anything — we'll bring screens.</div>
      </div>
    </div>
  );
}

// V3 — Quote-pull invite (white). Like Quotes-16-9 but as a webinar tease
function WebinarInviteV3() {
  return (
    <div style={{ width: 1200, fontFamily: 'Inter, system-ui, sans-serif', background: '#FFFFFF', borderRadius: 12, overflow: 'hidden', border: '1px solid #E4E7EC' }}>
      <div style={{ padding: '24px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #E4E7EC' }}>
        <img src={window.__assets('brandos/logo-landscape-dark.svg')} style={{ height: 28 }} alt="disguise" />
        <div style={{ display: 'flex', gap: 10 }}>
          <span className="chip chip--magenta">Webinar</span>
          <span className="chip chip--green">9 July · 4 pm BST</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr' }}>
        {/* Left — pull quote, white space, calm */}
        <div style={{ padding: '64px 56px' }}>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 96, lineHeight: 0.6, color: 'var(--accent-magenta)', letterSpacing: '-0.05em' }}>"</div>
          <div style={{ marginTop: 24, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 48, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#101828' }}>
            We didn't add features.<br/>
            We removed friction. Come see what we mean.
          </div>
          <div style={{ marginTop: 32, fontSize: 14, color: '#667085', lineHeight: 1.6 }}>
            – Cam Whitfield<br/>
            <span style={{ color: '#101828', fontWeight: 600 }}>Product Manager, myDisguise</span>
          </div>

          <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid #E4E7EC' }}>
            <a href="#" className="btn btn--primary" style={{ padding: '15px 22px', fontSize: 14 }}>
              Save my seat
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </a>
            <span style={{ marginLeft: 14, fontSize: 12, color: '#98A2B3' }}>20 min + Q&A · recording sent to all registrants</span>
          </div>
        </div>

        {/* Right — agenda card on dark */}
        <div style={{ background: '#101828', color: '#FFFFFF', padding: '64px 48px' }}>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>What we'll cover</div>
          <div style={{ marginTop: 24 }}>
            {[
              ['01', 'Why we built myDisguise'],
              ['02', 'Your dashboard, top to bottom'],
              ['03', 'License assignment for fleets'],
              ['04', 'Renewal forecasts in plain English'],
              ['05', 'Disguise Learn, embedded'],
              ['06', 'Live Q&A — anything goes'],
            ].map(([n, t], i) => (
              <div key={n} style={{ display: 'flex', gap: 16, padding: '12px 0', borderTop: i ? '1px solid #1D2939' : 'none' }}>
                <span style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 12, color: 'var(--accent-magenta)', width: 24 }}>{n}</span>
                <span style={{ fontFamily: 'Aeonik, sans-serif', fontSize: 16, color: '#FFFFFF' }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

window.WebinarInviteV2 = WebinarInviteV2;
window.WebinarInviteV3 = WebinarInviteV3;
