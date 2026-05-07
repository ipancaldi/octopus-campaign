// 3 editorial announcement email variants — light/white background, big hero imagery,
// personalised, less UI-heavy. They engage and inform; single CTA each.

// Shared helpers
const emailWrap = {
  width: 600, fontFamily: 'Inter, system-ui, sans-serif',
  background: '#FFFFFF', color: '#1D2939',
  borderRadius: 12, overflow: 'hidden', border: '1px solid #E4E7EC',
};

function PreheaderStrip({ subject, preheader }) {
  return (
    <div style={{ padding: '10px 24px', background: '#F9FAFB', fontSize: 11, color: '#667085', letterSpacing: '0.04em', borderBottom: '1px solid #E4E7EC', display: 'flex', justifyContent: 'space-between' }}>
      <span>Subject — {subject}</span>
      <span>Preheader — {preheader}</span>
    </div>
  );
}

function EmailHeaderLight() {
  return (
    <div style={{ padding: '24px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <img src={window.__assets('brandos/logo-landscape-dark.svg')} style={{ height: 26 }} alt="disguise" />
      <span style={{ fontSize: 11, color: '#98A2B3', letterSpacing: '0.06em', textTransform: 'uppercase' }}>For customers</span>
    </div>
  );
}

function EmailFooterLight() {
  return (
    <div style={{ borderTop: '1px solid #E4E7EC', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#F9FAFB' }}>
      <div style={{ fontSize: 11, color: '#98A2B3' }}>disguise · 87 Notting Hill Gate, London W11 3JZ</div>
      <div style={{ display: 'flex', gap: 16, fontSize: 11, color: '#98A2B3' }}>
        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Preferences</a>
        <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Unsubscribe</a>
      </div>
    </div>
  );
}

// V1 — "A letter from product"
// Editorial. Massive hero, no UI cards, just paragraphs and a quiet CTA.
function EmailAnnouncementV1() {
  return (
    <div style={emailWrap}>
      <PreheaderStrip
        subject="A quieter way to manage what you already own"
        preheader="A short note from Cam · myDisguise is now live"
      />
      <EmailHeaderLight />

      {/* Hero — full bleed, no overlay */}
      <div style={{ height: 380, background: `#000 url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />

      <div style={{ padding: '40px 48px 48px' }}>
        <div style={{ fontSize: 11, color: 'var(--accent-magenta)', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700 }}>A note from product</div>

        <div style={{ marginTop: 14, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 44, lineHeight: 1.05, letterSpacing: '-0.025em', color: '#101828' }}>
          Igor — meet <span style={{ color: 'var(--accent-magenta)', fontWeight: 400 }}>myDisguise</span>.
        </div>

        <p style={{ marginTop: 28, fontSize: 17, lineHeight: 1.65, color: '#344054' }}>
          We've spent the last year quietly rebuilding the workspace your team uses to keep track of every Designer, X1, RenderStream and Mapping&nbsp;Matter you've ever bought from us.
        </p>
        <p style={{ marginTop: 14, fontSize: 17, lineHeight: 1.65, color: '#344054' }}>
          It's not a new product. It's the same disguise, just easier to live with — one calm portal where licenses, renewals, downloads, and Disguise&nbsp;Learn finally sit in the same place.
        </p>
        <p style={{ marginTop: 14, fontSize: 17, lineHeight: 1.65, color: '#344054' }}>
          Sign in with the work email tied to your account. Your <strong style={{ color: '#101828' }}>3 active subscriptions</strong> across <strong style={{ color: '#101828' }}>Stage 5</strong> are already there waiting.
        </p>

        <a href="#" className="btn btn--primary" style={{ marginTop: 32, padding: '16px 26px', fontSize: 15 }}>
          Open myDisguise
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
        </a>

        <div style={{ marginTop: 36, paddingTop: 24, borderTop: '1px solid #E4E7EC', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6DF0, #8200E8)' }} />
          <div>
            <div style={{ fontSize: 14, color: '#101828', fontWeight: 600 }}>Cam Whitfield</div>
            <div style={{ fontSize: 12, color: '#667085' }}>Product Manager · myDisguise</div>
          </div>
        </div>
      </div>

      <EmailFooterLight />
    </div>
  );
}

// V2 — "Personal inventory"
// Editorial: a portrait-feel hero of a disguise stage, then a personalised line about
// what's already in the user's account. Long-form first paragraph, single CTA.
function EmailAnnouncementV2() {
  return (
    <div style={emailWrap}>
      <PreheaderStrip
        subject="Igor — your Disguise tools, in one place"
        preheader="Your subscriptions, licenses and training, now under one roof"
      />
      <EmailHeaderLight />

      {/* Hero — production photography full bleed */}
      <div style={{ position: 'relative', height: 420, background: `#000 url(${window.__assets('brandos/img-stage-1.jpg')}) center/cover` }}>
        <div style={{ position: 'absolute', left: 40, bottom: 32, color: '#FFFFFF' }}>
          <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>myDisguise · live now</div>
          <div style={{ marginTop: 14, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 56, lineHeight: 1.0, letterSpacing: '-0.03em', color: '#FFFFFF' }}>
            Less paperwork.<br/>
            <span style={{ color: 'var(--accent-magenta)', fontWeight: 400 }}>More show.</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '40px 48px 16px' }}>
        <p style={{ margin: 0, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 24, lineHeight: 1.4, color: '#101828', letterSpacing: '-0.01em' }}>
          Hi Igor — we've kept you waiting on a few things.
        </p>
        <p style={{ marginTop: 22, fontSize: 17, lineHeight: 1.7, color: '#344054' }}>
          From this week, every disguise tool you and the Lumen Studios team manage lives in one place: <strong style={{ color: '#101828' }}>myDisguise</strong>. Your three Designer&nbsp;Pro seats, the Mapping&nbsp;Matter renewal coming up in <span style={{ color: '#101828', fontWeight: 600 }}>47 days</span>, and the half-finished RenderStream course you started in March — all sitting quietly on the dashboard, ready when you are.
        </p>
      </div>

      {/* Soft inventory strip — copy, not UI cards */}
      <div style={{ margin: '0 48px', padding: '24px 0', borderTop: '1px solid #E4E7EC', borderBottom: '1px solid #E4E7EC' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            ['3', 'subscriptions ready'],
            ['11', 'licenses to assign'],
            ['47d', 'until your next renewal'],
          ].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 36, lineHeight: 1, color: '#101828', letterSpacing: '-0.02em' }}>{n}</div>
              <div style={{ marginTop: 6, fontSize: 12, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '32px 48px 48px' }}>
        <a href="#" className="btn btn--primary" style={{ width: '100%', padding: '16px 20px', fontSize: 15 }}>
          See what's in my account
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
        </a>
        <div style={{ marginTop: 14, fontSize: 12, color: '#98A2B3', lineHeight: 1.6 }}>
          We've migrated everything we know about your account. Nothing changes about how your products work — just how you find them.
        </div>
      </div>

      <EmailFooterLight />
    </div>
  );
}

// V3 — "Magazine"
// Editorial: feels like a magazine cover. Pull quote, big headline, byline.
function EmailAnnouncementV3() {
  return (
    <div style={emailWrap}>
      <PreheaderStrip
        subject="The portal we wish we'd had ten years ago"
        preheader="myDisguise · the platform evolution behind the scenes"
      />
      <EmailHeaderLight />

      {/* Magazine masthead */}
      <div style={{ padding: '8px 48px 24px', borderBottom: '1px solid #E4E7EC', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#101828' }}>Vol. 01 · Platform</div>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 700, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#98A2B3' }}>June 2026</div>
      </div>

      {/* Big editorial title */}
      <div style={{ padding: '40px 48px 28px' }}>
        <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 56, lineHeight: 1.0, letterSpacing: '-0.03em', color: '#101828' }}>
          The portal we wish we'd had <span style={{ fontStyle: 'italic', fontWeight: 400 }}>ten years ago.</span>
        </div>
        <div style={{ marginTop: 18, fontSize: 16, color: '#667085', maxWidth: 470, lineHeight: 1.55 }}>
          Why we rebuilt the customer workspace from scratch — and what it means for your next show.
        </div>
      </div>

      {/* Hero — editorial photo */}
      <div style={{ height: 320, background: `#000 url(brandos/img-stage-2.jpg) center/cover` }} />

      <div style={{ padding: '36px 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 32 }}>
          <div>
            <div style={{ fontSize: 10, color: 'var(--accent-magenta)', letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700 }}>By</div>
            <div style={{ marginTop: 8, fontSize: 14, color: '#101828', fontWeight: 600, lineHeight: 1.4 }}>Phivos<br/>Antoniades</div>
            <div style={{ marginTop: 4, fontSize: 12, color: '#667085' }}>Product Marketing</div>
          </div>
          <div>
            <p style={{ margin: 0, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 22, lineHeight: 1.45, color: '#101828', letterSpacing: '-0.01em' }}>
              "Customers shouldn't have to email us to find out what they own. So we built a place where they don't have to."
            </p>
            <p style={{ marginTop: 22, fontSize: 16, lineHeight: 1.7, color: '#344054' }}>
              Igor, here's what's in <strong style={{ color: '#101828' }}>myDisguise</strong> from today: every active subscription, every assigned license, every machine, every download, every receipt — and the courses your team is partway through on Disguise&nbsp;Learn. All in one calm dashboard, organised the way your studio actually thinks about its tools.
            </p>
            <p style={{ marginTop: 14, fontSize: 16, lineHeight: 1.7, color: '#344054' }}>
              We didn't add features. We removed friction. The same products, finally in the same room.
            </p>

            <a href="#" className="btn btn--primary" style={{ marginTop: 26, padding: '15px 22px', fontSize: 14 }}>
              Read the full story
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </a>
          </div>
        </div>
      </div>

      <EmailFooterLight />
    </div>
  );
}

window.EmailAnnouncementV1 = EmailAnnouncementV1;
window.EmailAnnouncementV2 = EmailAnnouncementV2;
window.EmailAnnouncementV3 = EmailAnnouncementV3;
