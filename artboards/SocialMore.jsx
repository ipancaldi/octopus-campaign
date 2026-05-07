// 5 more social options — including LinkedIn carousels.
// All sentence-case headlines (no ALLCAPS).

// 1) LinkedIn carousel — 5 slides, 1080×1350 (portrait LI carousel)
function CarouselSlide({ idx, total, eyebrow, headline, body, footer, accent = 'magenta', dark = true, hero }) {
  const bg = dark ? '#0A0F1B' : '#FFFFFF';
  const fg = dark ? '#FFFFFF' : '#101828';
  const muted = dark ? 'rgba(255,255,255,0.65)' : '#475467';
  return (
    <div style={{ width: 432, height: 540, position: 'relative', background: bg, color: fg, overflow: 'hidden', borderRadius: 8, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {hero}
      <div style={{ position: 'absolute', left: 24, top: 22, right: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <img src={dark ? window.__assets('brandos/logo-landscape-white.svg') : window.__assets('brandos/logo-landscape-dark.svg')} style={{ height: 16 }} alt="" />
        <div style={{ fontFamily: 'IBM Plex Mono, ui-monospace, monospace', fontSize: 10, color: muted, letterSpacing: '0.06em' }}>{idx} / {total}</div>
      </div>
      <div style={{ position: 'absolute', left: 24, bottom: footer ? 56 : 24, right: 24 }}>
        {eyebrow && <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: `var(--accent-${accent})` }}>{eyebrow}</div>}
        <div style={{ marginTop: 12, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 30, lineHeight: 1.05, letterSpacing: '-0.02em', color: fg }}>{headline}</div>
        {body && <p style={{ marginTop: 12, fontSize: 13, lineHeight: 1.5, color: muted }}>{body}</p>}
      </div>
      {footer && <div style={{ position: 'absolute', left: 24, bottom: 20, right: 24, fontSize: 11, color: muted, fontFamily: 'IBM Plex Mono, ui-monospace, monospace', letterSpacing: '0.04em' }}>{footer}</div>}
    </div>
  );
}

function LinkedInCarousel() {
  const slides = [
    {
      eyebrow: 'New · for our customers',
      headline: <>A quieter way to own Disguise.</>,
      body: 'Today we open myDisguise — the self-service portal we should have built years ago.',
      footer: 'Swipe →',
      hero: <div style={{ position: 'absolute', inset: 0, background: `url(${window.__assets('brandos/kv-octopus.png')}) center/cover`, opacity: 0.6 }} />,
    },
    {
      eyebrow: '01 · The problem',
      headline: <>Most teams track their Disguise stack in a Notion page.</>,
      body: 'Or a spreadsheet. Or, our favourite, a whiteboard. We asked twenty studios — almost all of them.',
      footer: 'Swipe →',
    },
    {
      eyebrow: '02 · The fix',
      headline: <>Every license, in one calm view.</>,
      body: 'Designer, X1, RenderStream, Mapping Matter — assigned, expiring, or sitting unused. All visible, all in seconds.',
      dark: false,
      footer: 'Swipe →',
    },
    {
      eyebrow: '03 · The bonus',
      headline: <>Disguise Learn lives inside it.</>,
      body: 'Training history, certificates, what your operators are partway through. No more forwarded course links.',
      footer: 'Swipe →',
    },
    {
      eyebrow: '04 · You',
      headline: <>Open it. Tell us what's missing.</>,
      body: 'Sign in with the email you already use with us. Replies go to a real human. We listen better the second time.',
      footer: 'my.disguise.one',
      hero: <div style={{ position: 'absolute', right: -100, bottom: -100, width: 360, height: 360, transform: 'rotate(45deg)', border: '1.5px solid rgba(255,109,240,0.3)', borderRadius: 16 }} />,
    },
  ];
  return (
    <div style={{ display: 'flex', gap: 16, padding: 24, background: '#F2F4F7', borderRadius: 12 }}>
      {slides.map((s, i) => <CarouselSlide key={i} idx={i + 1} total={slides.length} {...s} />)}
    </div>
  );
}

// 2) Three-up "thread" social card (square) — sentence-case statement
function SocialThreeUp() {
  const stats = [
    ['One', 'place', 'magenta'],
    ['Every', 'license', 'green'],
    ['Less', 'paperwork', 'yellow'],
  ];
  return (
    <div style={{ width: 720, height: 720, position: 'relative', background: '#FFFFFF', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif', padding: 48 }}>
      <img src={window.__assets('brandos/logo-landscape-dark.svg')} style={{ height: 28 }} alt="disguise" />
      <div style={{ marginTop: 32, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 36, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#101828' }}>
        myDisguise, in three words.
      </div>
      <div style={{ marginTop: 56, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {stats.map(([a, b, c]) => (
          <div key={b} style={{ display: 'flex', alignItems: 'baseline', gap: 24, padding: '20px 0', borderTop: '1px solid #EAECF0' }}>
            <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 88, lineHeight: 0.9, letterSpacing: '-0.03em', color: `var(--accent-${c})` }}>{a}</div>
            <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 400, fontSize: 36, color: '#101828', letterSpacing: '-0.02em' }}>{b}</div>
          </div>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 48, bottom: 36, fontFamily: 'IBM Plex Mono, ui-monospace, monospace', fontSize: 12, color: '#98A2B3', letterSpacing: '0.04em' }}>my.disguise.one →</div>
    </div>
  );
}

// 3) Founder quote — white, sentence-case, photographic feel
function SocialFounderNote() {
  return (
    <div style={{ width: 720, height: 720, position: 'relative', background: '#FFFFFF', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif', padding: 56 }}>
      <img src={window.__assets('brandos/logo-landscape-dark.svg')} style={{ height: 26 }} alt="disguise" />
      <div style={{ position: 'absolute', right: 56, top: 56, fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>A note from us</div>
      <div style={{ marginTop: 80, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 38, lineHeight: 1.2, letterSpacing: '-0.015em', color: '#101828' }}>
        We left you to file the paperwork yourselves for too long.
      </div>
      <div style={{ marginTop: 24, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 32, lineHeight: 1.25, letterSpacing: '-0.015em', color: '#475467' }}>
        myDisguise is our reply — a quiet portal for everything you own from us. Available today.
      </div>
      <div style={{ position: 'absolute', left: 56, bottom: 56, right: 56, paddingTop: 20, borderTop: '1px solid #EAECF0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6DF0, #8200E8)' }} />
          <div>
            <div style={{ fontSize: 13, color: '#101828', fontWeight: 600 }}>Cam Whitfield</div>
            <div style={{ fontSize: 11, color: '#667085' }}>Product Lead, myDisguise</div>
          </div>
        </div>
        <div style={{ fontFamily: 'IBM Plex Mono, ui-monospace, monospace', fontSize: 11, color: '#98A2B3', letterSpacing: '0.04em' }}>my.disguise.one</div>
      </div>
    </div>
  );
}

// 4) Stat-card — single big number on black
function SocialStatCard() {
  return (
    <div style={{ width: 720, height: 720, position: 'relative', background: '#000', overflow: 'hidden', borderRadius: 12, fontFamily: 'Inter, system-ui, sans-serif', padding: 56, color: '#FFFFFF' }}>
      <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 26 }} alt="" />
      <div style={{ marginTop: 80, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 240, lineHeight: 0.85, letterSpacing: '-0.04em', color: 'var(--accent-magenta)' }}>1</div>
      <div style={{ marginTop: 12, fontFamily: 'Aeonik, sans-serif', fontWeight: 400, fontSize: 36, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#FFFFFF' }}>
        portal. Every Disguise<br/>tool you own.
      </div>
      <div style={{ marginTop: 24, fontSize: 14, color: 'rgba(255,255,255,0.6)', maxWidth: 460, lineHeight: 1.55 }}>
        Designer · X1 · RenderStream · Mapping Matter · Cloud · Disguise Learn — assignments, renewals, downloads, training. All in one calm view.
      </div>
      <div style={{ position: 'absolute', left: 56, bottom: 36, fontFamily: 'IBM Plex Mono, ui-monospace, monospace', fontSize: 12, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.04em' }}>my.disguise.one →</div>
    </div>
  );
}

// 5) "How it shows up" mini-carousel — 3-slide horizontal explainer for X / LinkedIn link share, 16:9 each
function HowItShowsUp() {
  const slides = [
    { eyebrow: 'You', headline: 'sign in with the email you already use.', accent: 'magenta' },
    { eyebrow: 'It', headline: 'pre-loads every license tied to your account.', accent: 'green' },
    { eyebrow: 'Done', headline: 'assign, renew, train — from one quiet view.', accent: 'yellow' },
  ];
  return (
    <div style={{ display: 'flex', gap: 14, padding: 20, background: '#F2F4F7', borderRadius: 12 }}>
      {slides.map((s, i) => (
        <div key={i} style={{ width: 320, height: 180, padding: 22, background: '#FFFFFF', borderRadius: 8, position: 'relative', fontFamily: 'Inter, system-ui, sans-serif' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <img src={window.__assets('brandos/logo-landscape-dark.svg')} style={{ height: 14 }} alt="" />
            <div style={{ fontFamily: 'IBM Plex Mono, ui-monospace, monospace', fontSize: 9, color: '#98A2B3', letterSpacing: '0.06em' }}>{i + 1} / {slides.length}</div>
          </div>
          <div style={{ marginTop: 18, fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: `var(--accent-${s.accent})` }}>{s.eyebrow}</div>
          <div style={{ marginTop: 8, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 22, lineHeight: 1.1, letterSpacing: '-0.015em', color: '#101828' }}>{s.headline}</div>
        </div>
      ))}
    </div>
  );
}

window.LinkedInCarousel = LinkedInCarousel;
window.SocialThreeUp = SocialThreeUp;
window.SocialFounderNote = SocialFounderNote;
window.SocialStatCard = SocialStatCard;
window.HowItShowsUp = HowItShowsUp;
