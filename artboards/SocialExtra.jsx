// Social formats based on Figma templates from "Social templates" file:
// - Quote 16:9 (Aeonik light + magenta double-quote)
// - Edu Day 1:1 (big DISGUISE wordmark + ALLCAPS title block)
// - Top-Headline (Aeonik headline + magenta description, KV bottom)
// - Cover 1:1 (full-bleed KV + bigger logo lockup)
// - 16:9 wide announcement (clean, no arch overlay)
// - Story 9:16 minimal (no graphic overlay, just KV + headline)
// - Quote testimonial 1:1 (Aeonik + magenta quote glyph, no gradient)
// - Magenta block (solid #FF6DF0 + black Aeonik headline)
// - Diamond pictogram 1:1 (logo-mark hero, dark)
// - Email banner 600×200 (clean, bigger logo)

// Big Disguise wordmark — uses logo-landscape-white at large size
function BigLogo({ height = 36 }) {
  return <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height, display: 'block' }} alt="disguise" />;
}

// 1) Quote 16:9 — directly from Figma "Quotes 16-9 V1": magenta double-quote top-left, big Aeonik light body, attribution bottom. NO gradient, NO photo.
function SocialQuoteWide() {
  return (
    <div style={{ width: 960, height: 540, position: 'relative', background: '#000', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif', padding: 56 }}>
      <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 96, lineHeight: 0.6, color: 'var(--accent-magenta)', letterSpacing: '-0.05em' }}>"</div>
      <div style={{ marginTop: 36, maxWidth: 640 }}>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 44, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
          First time I've actually known what we own across four shows."
        </div>
      </div>
      <div style={{ position: 'absolute', left: 56, bottom: 36, fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>
        – Sara Lindqvist,<br />Tech Director, Lumen Studios<br /><span style={{ color: 'rgba(255,255,255,0.45)' }}>myDisguise · pilot</span>
      </div>
      <div style={{ position: 'absolute', right: 56, bottom: 36 }}>
        <BigLogo height={28} />
      </div>
    </div>);

}

// 2) Edu Day-style 1:1 — logo HUGE top, ALLCAPS Aeonik title, body, accent details. NO image, just black canvas.
function SocialEduStyle() {
  return (
    <div style={{ width: 720, height: 720, position: 'relative', background: '#000', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif', padding: 48 }}>
      <BigLogo height={42} />
      <div style={{ marginTop: 88, fontFamily: 'Aeonik, sans-serif', fontWeight: 500, fontSize: 76, lineHeight: 0.95, letterSpacing: '-0.025em', color: '#FFFFFF', textTransform: 'uppercase' }}>
        MY DISGUISE<br />NOW LIVE
      </div>
      <div style={{ marginTop: 28, maxWidth: 460, fontSize: 17, lineHeight: 1.5, color: 'rgba(255,255,255,0.85)' }}>
        Manage every license, subscription and training course from one quiet portal — built for the people who run shows, not paperwork.
      </div>
      <div style={{ position: 'absolute', left: 48, bottom: 130, fontFamily: 'Aeonik, sans-serif', fontSize: 22, color: 'var(--accent-magenta)' }}>Rolling out · End of June 2026</div>
      <div style={{ position: 'absolute', left: 48, bottom: 48, color: 'var(--accent-magenta)', fontSize: 15, lineHeight: 1.5 }}>my.disguise.one<br />Sign in with your work email</div>
    </div>);

}

// 3) Top-headline KV 1:1 — Aeonik headline top, KV bottom-half, no arch overlay
function SocialTopHeadline() {
  return (
    <div style={{ width: 720, height: 720, position: 'relative', background: '#0B1320', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ position: 'absolute', left: 48, top: 48 }}>
        <BigLogo height={32} />
      </div>
      <div style={{ position: 'absolute', left: 48, top: 130, right: 48 }}>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 60, lineHeight: 1.0, letterSpacing: '-0.025em', color: '#FFFFFF' }}>
          Your tools.<br />Your licenses.<br />One place.
        </div>
        <div style={{ marginTop: 18, fontSize: 17, color: 'var(--accent-magenta)', maxWidth: 440 }}>
          The new self-service portal for every Disguise customer.
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 280, background: `url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />
    </div>);

}

// 4) Cover-style 1:1 — full-bleed KV with massive logo + minimal mark, like the brand cover
function SocialCover() {
  return (
    <div style={{ width: 720, height: 720, position: 'relative', background: '#000', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ position: 'absolute', inset: 0, background: `url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 35%, rgba(0,0,0,0.95) 100%)' }} />
      <div style={{ position: 'absolute', left: 48, top: 48 }}>
        <BigLogo height={40} />
      </div>
      <div style={{ position: 'absolute', left: 48, bottom: 48, right: 48 }}>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>MYDISGUISE</div>
        <div style={{ marginTop: 14, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 56, lineHeight: 1.0, letterSpacing: '-0.025em', color: '#FFFFFF' }}>
          Less paperwork.<br />More show.
        </div>
      </div>
    </div>);

}

// 5) 16:9 announcement — clean: KV right, headline left, no arch overlay
function SocialAnnouncement169() {
  return (
    <div style={{ width: 960, height: 502, position: 'relative', background: '#0B1320', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '52%', padding: 48, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <BigLogo height={34} />
        <div>
          <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>MYDISGUISE · NOW LIVE</div>
          <div style={{ marginTop: 16, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 52, lineHeight: 1.0, letterSpacing: '-0.025em', color: '#FFFFFF' }}>
            One quiet place for every Disguise tool you own.
          </div>
        </div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>my.disguise.one · Sign in with your work email</div>
      </div>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '52%', background: `url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '52%', background: 'linear-gradient(90deg, rgba(11,19,32,1) 0%, rgba(11,19,32,0.0) 18%)' }} />
    </div>);

}

// 6) Story 9:16 minimal — full-bleed KV, big logo, headline only, no overlay graphic
function SocialStoryClean() {
  return (
    <div style={{ width: 405, height: 720, position: 'relative', background: '#000', overflow: 'hidden', borderRadius: 18, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ position: 'absolute', inset: 0, background: `url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.0) 55%, rgba(0,0,0,0.92) 100%)' }} />
      <div style={{ position: 'absolute', left: 28, top: 32, right: 28 }}>
        <BigLogo height={28} />
      </div>
      <div style={{ position: 'absolute', left: 28, bottom: 130, right: 28 }}>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>MYDISGUISE · NOW LIVE</div>
        <div style={{ marginTop: 14, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 46, lineHeight: 1.0, letterSpacing: '-0.025em', color: '#FFFFFF' }}>
          Less paperwork.<br />More show.
        </div>
      </div>
      <div style={{ position: 'absolute', left: 28, right: 28, bottom: 36 }}>
        <div style={{ background: 'var(--accent-magenta)', color: '#101828', borderRadius: 999, padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 14, fontWeight: 600 }}>
          <span>my.disguise.one</span>
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_outward</span>
        </div>
      </div>
    </div>);

}

// 7) Magenta block — full magenta canvas, black Aeonik headline (variant of Figma "Magenta block")
function SocialMagentaBlock() {
  return (
    <div style={{ width: 720, height: 720, position: 'relative', background: 'var(--accent-magenta)', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif', padding: 48 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <img src={window.__assets('brandos/logo-landscape-dark.svg')} style={{ height: 36 }} alt="disguise" />
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#101828' }}><span style={{ color: 'rgb(255, 108, 240)' }}>MYDISGUISE</span></div>
      </div>
      <div style={{ marginTop: 130, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 84, lineHeight: 0.95, letterSpacing: '-0.03em', color: '#101828' }}>
        Renewals,<br />without the<br />spreadsheet.
      </div>
      <div style={{ marginTop: 32, maxWidth: 460, fontSize: 17, lineHeight: 1.5, color: '#101828', opacity: 0.85 }}>
        See every license, expiry and assignment in one place — and forecast renewals before the show, not during it.
      </div>
      <div style={{ position: 'absolute', left: 48, bottom: 48, fontFamily: 'Aeonik, sans-serif', fontSize: 18, color: '#101828', fontWeight: 500 }}>my.disguise.one →</div>
    </div>);

}

// 8) Diamond pictogram 1:1 — uses logo-mark large at center, dark canvas (cover-style)
function SocialDiamond() {
  return (
    <div style={{ width: 720, height: 720, position: 'relative', background: 'radial-gradient(ellipse at 50% 60%, #1D2939 0%, #050810 75%)', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif', padding: 48 }}>
      <BigLogo height={32} />
      <div style={{ position: 'absolute', left: '50%', top: '40%', transform: 'translate(-50%,-50%)' }}>
        <img src={window.__assets('brandos/logo-mark-white.svg')} style={{ width: 240, height: 240, filter: 'drop-shadow(0 0 80px rgba(255,109,240,0.35))' }} alt="" />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 56, textAlign: 'center', padding: '0 48px' }}>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>MYDISGUISE</div>
        <div style={{ marginTop: 18, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 46, lineHeight: 1.0, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
          Quietly powerful.<br />Now yours.
        </div>
        <div style={{ marginTop: 18, fontSize: 13, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.04em' }}>my.disguise.one</div>
      </div>
    </div>);

}

// 9) Email banner 600×200 — bigger logo, no overlay graphic
function EmailBanner() {
  return (
    <div style={{ width: 600, height: 200, position: 'relative', background: '#0B1320', overflow: 'hidden', borderRadius: 8, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '55%', background: `url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '55%', background: 'linear-gradient(90deg, rgba(11,19,32,1) 0%, rgba(11,19,32,0.0) 30%)' }} />
      <div style={{ position: 'absolute', left: 24, top: 22 }}>
        <BigLogo height={26} />
      </div>
      <div style={{ position: 'absolute', left: 24, top: 66, maxWidth: 320 }}>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>MYDISGUISE · NOW LIVE</div>
        <div style={{ marginTop: 8, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 28, lineHeight: 1.0, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
          Your tools. Your licenses. One place.
        </div>
      </div>
      <div style={{ position: 'absolute', left: 24, bottom: 18, fontSize: 11, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.04em' }}>my.disguise.one →</div>
    </div>);

}

window.SocialQuoteWide = SocialQuoteWide;
window.SocialEduStyle = SocialEduStyle;
window.SocialTopHeadline = SocialTopHeadline;
window.SocialCover = SocialCover;
window.SocialAnnouncement169 = SocialAnnouncement169;
window.SocialStoryClean = SocialStoryClean;
window.SocialMagentaBlock = SocialMagentaBlock;
window.SocialDiamond = SocialDiamond;
window.EmailBanner = EmailBanner;