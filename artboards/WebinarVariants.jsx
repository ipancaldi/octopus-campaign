// Two webinar variants modelled directly on Figma templates.
// V1: Events 16:9 V3 — left column ALLCAPS event-mini-headline stack, right column chevron-cut masked photo, black bg.
// V2: Introduction 16:9 V1 — yellow→mint gradient panel + big circular masked KV photo.
// Per user rule: titles are NEVER all caps. The "ALLCAPS" eyebrow comes from the template — we keep it as a tiny eyebrow only.

function MiniHeadlineRow({ eyebrow, headline, sub, accent = '#FF6DF0' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {eyebrow && (
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: accent }}>{eyebrow}</div>
      )}
      <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 400, fontSize: 36, lineHeight: 1.1, letterSpacing: '-0.015em', color: '#FFFFFF' }}>{headline}</div>
      {sub && <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 400, fontSize: 18, lineHeight: 1.45, color: 'rgba(255,255,255,0.78)', whiteSpace: 'pre-line' }}>{sub}</div>}
    </div>
  );
}

// V1 — Events 16:9 V3 vocabulary
function WebinarVariantAwards() {
  // chevron mask path from Figma template (612.7×562)
  const maskPath = "M 0 82.899 L 612.719 0 L 612.719 562 L 0 477.544 L 0 82.899 Z";
  return (
    <div style={{ width: 1200, height: 628, position: 'relative', background: '#000', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif', color: '#FFFFFF' }}>
      {/* Left column */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 507, height: 628, padding: '36px 28px' }}>
        <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 24 }} alt="disguise" />
        <div style={{ marginTop: 44, display: 'flex', flexDirection: 'column', gap: 36 }}>
          <MiniHeadlineRow eyebrow="Live webinar" headline="A guided tour of myDisguise." />
          <MiniHeadlineRow
            eyebrow="9 July 2026"
            headline="4:00 pm BST"
            sub={"20-minute walkthrough\nLive Q&A · replay sent\n\nHosted by Cam Whitfield,\nProduct Lead, myDisguise"}
          />
        </div>
        <div style={{ position: 'absolute', left: 28, bottom: 28, display: 'flex', alignItems: 'center', gap: 16 }}>
          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 20px', background: 'var(--accent-magenta)', color: '#101828', borderRadius: 999, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
            Save my seat
            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>arrow_outward</span>
          </a>
          <span style={{ fontFamily: 'IBM Plex Mono, ui-monospace, monospace', fontSize: 11, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.04em' }}>my.disguise.one/webinar</span>
        </div>
      </div>

      {/* Right column — chevron-masked KV (template pattern) */}
      <div style={{ position: 'absolute', left: 507, top: 0, width: 693, height: 628 }}>
        <div style={{ position: 'absolute', left: 41, top: 33, width: 612, height: 562, overflow: 'hidden' }}>
          <svg width={612.7} height={562} viewBox="0 0 612.719 562" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <clipPath id="chev"><path d={maskPath} /></clipPath>
            </defs>
            <foreignObject x={0} y={0} width={612.7} height={562} clipPath="url(#chev)">
              <div xmlns="http://www.w3.org/1999/xhtml" style={{ width: '100%', height: '100%', background: `#000 url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />
            </foreignObject>
          </svg>
        </div>
      </div>
    </div>
  );
}

// V2 — Introduction 16:9 V1 vocabulary: yellow→mint gradient, circular masked image
function WebinarVariantQuote() {
  return (
    <div style={{ width: 1200, height: 628, position: 'relative', background: '#000', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif', color: '#FFFFFF' }}>
      {/* Left half — black with copy */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 600, height: 628, padding: '40px 36px' }}>
        <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 24 }} alt="disguise" />
        <div style={{ marginTop: 56, fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>Live webinar · 9 July</div>
        <h1 style={{ margin: '20px 0 0', fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 64, lineHeight: 1.0, letterSpacing: '-0.025em', color: '#FFFFFF' }}>
          Twenty minutes,<br/>a quieter portal,<br/><span style={{ color: 'var(--accent-magenta)' }}>your questions.</span>
        </h1>
        <p style={{ marginTop: 24, fontSize: 15, lineHeight: 1.55, color: 'rgba(255,255,255,0.72)', maxWidth: 480 }}>
          Cam Whitfield walks you through myDisguise — license assignment, renewals, training, the small things rental ops asked us to fix. Q&A after.
        </p>
        <div style={{ marginTop: 36, display: 'flex', gap: 32 }}>
          {[['Date', 'Thu 9 July'], ['Time', '4:00 pm BST'], ['Length', '20 + 15 min']].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>{k}</div>
              <div style={{ marginTop: 6, fontFamily: 'Aeonik, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 500 }}>{v}</div>
            </div>
          ))}
        </div>
        <a href="#" style={{ position: 'absolute', left: 36, bottom: 36, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 20px', background: 'var(--accent-magenta)', color: '#101828', borderRadius: 999, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
          Save my seat
          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>arrow_outward</span>
        </a>
      </div>

      {/* Right half — Introduction template: yellow→mint gradient + circular masked image */}
      <div style={{ position: 'absolute', left: 600, top: 0, width: 600, height: 628, background: 'linear-gradient(180deg, rgb(254,255,52) 0%, rgb(107,255,220) 100%)' }}>
        <div style={{ position: 'absolute', left: 100, top: 114, width: 400, height: 400, borderRadius: '50%', overflow: 'hidden', border: '1px solid #000', boxShadow: '0px 4px 12px rgba(0,0,0,0.25)' }}>
          <div style={{ position: 'absolute', inset: 0, background: '#D9D9D9' }} />
          <div style={{ position: 'absolute', left: -60, top: -20, width: 520, height: 440, background: `url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />
        </div>
        <div style={{ position: 'absolute', left: 100, bottom: 56, fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#000' }}>my.disguise.one/webinar</div>
      </div>
    </div>
  );
}

window.WebinarVariantAwards = WebinarVariantAwards;
window.WebinarVariantQuote = WebinarVariantQuote;
