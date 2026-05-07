// Three editorial announcement emails — white background, big hero imagery, personal tone.
// All headlines sentence-case (no ALLCAPS).

function EditorialShell({ subject, preheader, hero, eyebrow, headline, signature, children }) {
  return (
    <div style={{ width: 640, fontFamily: 'Inter, system-ui, sans-serif', background: '#FFFFFF', color: '#1D2939', borderRadius: 12, overflow: 'hidden', border: '1px solid #EAECF0' }}>
      <div style={{ padding: '10px 24px', background: '#F9FAFB', fontSize: 11, color: '#667085', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #EAECF0' }}>
        <span>Subject — {subject}</span>
        <span>Preheader — {preheader}</span>
      </div>
      <div style={{ padding: '24px 40px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <img src={window.__assets('brandos/logo-landscape-dark.svg')} style={{ height: 22 }} alt="disguise" />
        <span style={{ fontSize: 11, color: '#98A2B3', letterSpacing: '0.06em' }}>To our customers · May 2026</span>
      </div>
      {hero}
      <div style={{ padding: '0 56px 40px' }}>
        {eyebrow && <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent-magenta)' }}>{eyebrow}</div>}
        <h1 style={{ margin: '14px 0 0', fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 44, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#101828' }}>{headline}</h1>
        <div style={{ marginTop: 24, fontSize: 16, lineHeight: 1.7, color: '#344054' }}>{children}</div>
        {signature}
      </div>
      <div style={{ padding: '20px 40px', borderTop: '1px solid #EAECF0', background: '#F9FAFB', fontSize: 11, color: '#98A2B3', display: 'flex', justifyContent: 'space-between' }}>
        <span>disguise · 87 Notting Hill Gate, London</span>
        <span><a href="#" style={{ color: 'inherit' }}>Preferences</a> · <a href="#" style={{ color: 'inherit' }}>Unsubscribe</a></span>
      </div>
    </div>
  );
}

function Sig({ name, role, photoColor = '#FF6DF0' }) {
  return (
    <div style={{ marginTop: 36, paddingTop: 24, borderTop: '1px solid #EAECF0', display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ width: 44, height: 44, borderRadius: '50%', background: `linear-gradient(135deg, ${photoColor}, #8200E8)`, flexShrink: 0 }} />
      <div>
        <div style={{ fontSize: 14, color: '#101828', fontWeight: 600 }}>— {name}</div>
        <div style={{ fontSize: 13, color: '#667085' }}>{role}</div>
      </div>
    </div>
  );
}

// 1) "A note from the team" — letter-style, big hero KV
function EmailLetterFromTeam() {
  return (
    <EditorialShell
      subject="A note about something we built for you, Igor"
      preheader="Why we made myDisguise — and what it changes."
      hero={
        <div style={{ margin: '24px 40px 32px', height: 320, borderRadius: 8, background: `#000 url(${window.__assets('brandos/kv-octopus.png')}) center/cover`, position: 'relative' }}>
          <div style={{ position: 'absolute', left: 24, bottom: 20, fontFamily: 'Aeonik, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>Issue 01 · Spring 2026</div>
        </div>
      }
      eyebrow="A letter from the team"
      headline={<>Hi Igor — we built something quieter for you.</>}
      signature={<Sig name="Cam Whitfield" role="Product Lead, myDisguise" />}
    >
      <p style={{ margin: 0 }}>Last summer we asked twenty of you a question we'd been sitting on for a year: <em>"how do you actually keep track of everything you own from us?"</em></p>
      <p style={{ marginTop: 16 }}>The answers — sticky notes on monitors, a shared Notion page, one studio with a dedicated whiteboard — were honest, generous, and a little bit funny. They were also a quiet indictment of how we'd been running things. You'd bought into a toolset that was getting bigger every year, and we'd left you to file the paperwork yourselves.</p>
      <p style={{ marginTop: 16 }}><strong style={{ color: '#101828' }}>myDisguise is our reply.</strong> It's a single, calm portal where every Disguise purchase, license, renewal and training course lives in the same view — yours, your team's, the rental fleet's. Nothing flashy. Just the boring stuff, finally tidied up.</p>
      <p style={{ marginTop: 16 }}>You'll find it at <a href="#" style={{ color: 'var(--accent-magenta)' }}>my.disguise.one</a>, signed in with the email you already use with us. Have a look around. And — please — tell us what we got wrong. We listen better the second time.</p>
    </EditorialShell>
  );
}

// 2) "Three things you can do today" — informational, warm, no UI screenshots
function EmailThreeThings() {
  const items = [
    { n: '01', title: 'See everything you own, in one breath', body: 'Designer Pro, X1, RenderStream, Mapping Matter, every seat — pulled together from the threads they used to live in. The first time most teams open it, they find a license they\'d forgotten about.' },
    { n: '02', title: 'Move seats with your team, not against them', body: 'New operator on Tuesday\'s show? Reassign their license in seconds. The history is kept, the audit trail writes itself, the operator gets the install link in their inbox.' },
    { n: '03', title: 'Stop being surprised by renewals', body: 'A small forecast at the top of the dashboard tells you what\'s up next. No more invoices arriving the morning of a get-in. No more "wait, was that ours?".' },
  ];
  return (
    <EditorialShell
      subject="Three quiet things myDisguise does for you, Igor"
      preheader="Five-minute read · what to look for first."
      hero={
        <div style={{ margin: '24px 40px 32px', height: 280, borderRadius: 8, background: `#000 url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />
      }
      eyebrow="Three things"
      headline={<>Igor, three things worth ten minutes of your week.</>}
      signature={<Sig name="Phivos Christou" role="Product Marketing, Disguise" photoColor="#6BFFDA" />}
    >
      <p style={{ margin: 0 }}>Most of myDisguise is the kind of useful you only notice when it's already saved you something. Here are three that pay you back fastest — straight from the rental houses and studios who tested it with us.</p>
      <div style={{ marginTop: 32 }}>
        {items.map((it, i) => (
          <div key={it.n} style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: 20, padding: '24px 0', borderTop: i ? '1px solid #EAECF0' : 'none' }}>
            <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 40, lineHeight: 1, color: 'var(--accent-magenta)', letterSpacing: '-0.02em' }}>{it.n}</div>
            <div>
              <div style={{ fontFamily: 'Aeonik, sans-serif', fontSize: 22, fontWeight: 500, color: '#101828', lineHeight: 1.2 }}>{it.title}</div>
              <p style={{ margin: '10px 0 0', fontSize: 15, lineHeight: 1.6, color: '#475467' }}>{it.body}</p>
            </div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 24 }}>Sign in with your work email at <a href="#" style={{ color: 'var(--accent-magenta)' }}>my.disguise.one</a>. The first run pre-loads your account — there's nothing to set up.</p>
    </EditorialShell>
  );
}

// 3) "Pilot story" — magazine feature, customer voice
function EmailPilotStory() {
  return (
    <EditorialShell
      subject="How Lumen Studios got their weekends back, Igor"
      preheader="A story from one of our pilot customers."
      hero={
        <div style={{ position: 'relative', margin: '24px 40px 32px', height: 320, borderRadius: 8, overflow: 'hidden', background: `#000 url(${window.__assets('brandos/img-stage-1.jpg')}) center/cover` }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 50%, rgba(0,0,0,0.85) 100%)' }} />
          <div style={{ position: 'absolute', left: 24, bottom: 18, color: '#FFFFFF' }}>
            <div style={{ fontFamily: 'Aeonik, sans-serif', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>Field notes</div>
            <div style={{ marginTop: 4, fontFamily: 'Aeonik, sans-serif', fontSize: 16, fontWeight: 500 }}>Lumen Studios · Stockholm</div>
          </div>
        </div>
      }
      eyebrow="A customer story"
      headline={<>Igor — a quiet weekend, courtesy of a renewal forecast.</>}
      signature={<Sig name="Adrian Mason" role="Customer Success, Disguise" photoColor="#FCFF34" />}
    >
      <p style={{ margin: 0, fontSize: 22, lineHeight: 1.4, color: '#101828', fontWeight: 400 }}>
        "First time I've actually known what we own across four shows. The renewal forecast alone earned me a quiet weekend." <span style={{ color: '#98A2B3', fontSize: 14 }}>— Sara Lindqvist, Tech Director, Lumen Studios</span>
      </p>
      <p style={{ marginTop: 24 }}>Sara runs eleven Designer Pro seats, two RenderStream stacks and a fleet of Mapping Matter installs across four concurrent productions. Until this spring, she did it from a Notion page maintained — heroically — by whichever production manager hadn't quit that month.</p>
      <p style={{ marginTop: 16 }}>Lumen joined the myDisguise pilot in March. Three weeks in, Sara messaged us at 22:47 on a Thursday: <em>"the renewal forecast just told me a Mapping Matter seat expires the morning of our biggest get-in. Saved my Saturday."</em></p>
      <p style={{ marginTop: 16 }}>That's the gist of myDisguise — not a feature you point at, but a half-hour of admin a month that simply stops happening. Now it's open to every customer. Yours included.</p>
      <p style={{ marginTop: 16 }}><strong style={{ color: '#101828' }}>Open it at <a href="#" style={{ color: 'var(--accent-magenta)' }}>my.disguise.one</a></strong> — sign in with your work email. We pre-loaded your account. Tell us what's missing.</p>
    </EditorialShell>
  );
}

window.EmailLetterFromTeam = EmailLetterFromTeam;
window.EmailThreeThings = EmailThreeThings;
window.EmailPilotStory = EmailPilotStory;
