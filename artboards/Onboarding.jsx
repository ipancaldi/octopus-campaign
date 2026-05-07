// Onboarding email — generic compact email shell
function OnboardingEmail({ subject, preheader, eyebrow, eyebrowColor, headline, headlineHighlight, body, ctaLabel, bullets, footnote }) {
  const wrap = { width: 600, fontFamily: 'Inter, system-ui, sans-serif', background: '#101828', color: '#D0D5DD', borderRadius: 12, overflow: 'hidden', border: '1px solid #344054' };
  return (
    <div style={wrap}>
      <div style={{ padding: '10px 24px', background: '#0A0F1B', fontSize: 11, color: '#667085', display: 'flex', justifyContent: 'space-between' }}>
        <span>Subject — {subject}</span>
        <span>Preheader — {preheader}</span>
      </div>
      <div style={{ padding: '20px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1D2939' }}>
        <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 22 }} alt="disguise" />
        <span style={{ fontSize: 11, color: '#667085', letterSpacing: '0.06em', textTransform: 'uppercase' }}>myDisguise</span>
      </div>
      <div style={{ padding: '36px 32px 8px' }}>
        <span className={`chip chip--${eyebrowColor}`}>{eyebrow}</span>
        <h1 style={{ margin: '20px 0 0', fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 38, lineHeight: 1.1, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
          {headline} <span style={{ color: `var(--accent-${eyebrowColor})`, fontWeight: 400 }}>{headlineHighlight}</span>
        </h1>
        <p style={{ marginTop: 20, fontSize: 15, lineHeight: 1.55, color: '#D0D5DD' }}>{body}</p>
        {bullets && (
          <ul style={{ margin: '24px 0 0', padding: 0, listStyle: 'none' }}>
            {bullets.map((b, i) => (
              <li key={i} style={{ display: 'flex', gap: 12, padding: '12px 0', borderTop: i ? '1px solid #1D2939' : 'none' }}>
                <span className="material-symbols-outlined" style={{ color: `var(--accent-${eyebrowColor})`, fontSize: 20, flexShrink: 0 }}>{b.icon}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF' }}>{b.title}</div>
                  <div style={{ fontSize: 13, color: '#98A2B3', marginTop: 2 }}>{b.note}</div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div style={{ padding: '20px 32px 32px' }}>
        <a href="#" className="btn btn--primary" style={{ width: '100%', padding: '16px 20px', fontSize: 15, background: `var(--accent-${eyebrowColor})` }}>
          {ctaLabel}
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
        </a>
        {footnote && <div style={{ marginTop: 16, fontSize: 12, color: '#98A2B3', lineHeight: 1.5 }}>{footnote}</div>}
      </div>
      <div style={{ borderTop: '1px solid #1D2939', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0A0F1B', fontSize: 11, color: '#667085' }}>
        <span>disguise · London</span>
        <span>Step <strong style={{ color: '#D0D5DD' }}>{eyebrow.split('·')[0]}</strong></span>
      </div>
    </div>
  );
}

function OnboardingOne() {
  return <OnboardingEmail
    subject="Welcome to myDisguise — start here"
    preheader="A two-minute setup, then it runs itself."
    eyebrow="01 · Activate"
    eyebrowColor="magenta"
    headline="You're in."
    headlineHighlight="Let's set up your workspace."
    body="Hi Igor — myDisguise is now live for your account. Two quick steps and you're ready to roll."
    bullets={[
      { icon: 'person_add', title: 'Confirm your team', note: 'Invite teammates so licenses can move with the work.' },
      { icon: 'link', title: 'Link existing licenses', note: 'We pre-loaded what we have on file. Confirm and you\'re done.' },
    ]}
    ctaLabel="Finish setup"
    footnote="Two minutes, max. We saved your spot if you need to come back."
  />;
}
function OnboardingTwo() {
  return <OnboardingEmail
    subject="Three things worth doing in myDisguise"
    preheader="Small actions, big quiet."
    eyebrow="02 · Explore"
    eyebrowColor="green"
    headline="Three things"
    headlineHighlight="that pay you back."
    body="Now your workspace knows what you own, here's what's worth ten minutes of your time."
    bullets={[
      { icon: 'autorenew', title: 'Turn on renewal reminders', note: 'No more surprise expirations on the morning of a show.' },
      { icon: 'group', title: 'Set seat permissions', note: 'Decide who can assign, transfer or download.' },
      { icon: 'school', title: 'Pick up Disguise Learn', note: 'Your training history and certificates live here too.' },
    ]}
    ctaLabel="Open my workspace"
    footnote="You'll find each of these in the side nav under Subscriptions, Team, and Learn."
  />;
}
function OnboardingThree() {
  return <OnboardingEmail
    subject="Anything missing? We're listening."
    preheader="Real humans, real fast."
    eyebrow="03 · Support"
    eyebrowColor="orange"
    headline="Stuck on something?"
    headlineHighlight="Tap us in."
    body="Two weeks in. If anything in myDisguise feels off — a missing license, a confusing label, a workflow you wish existed — tell us. A real person on the team reads every reply."
    bullets={[
      { icon: 'forum', title: 'Ask in-product', note: 'The chat bubble routes straight to your account team.' },
      { icon: 'menu_book', title: 'Browse the Knowledge Base', note: '120+ short guides, all updated for myDisguise.' },
      { icon: 'event', title: 'Book a 1:1 walkthrough', note: 'For accounts with 10+ licenses, free, 30 minutes.' },
    ]}
    ctaLabel="Send feedback"
    footnote="Adrian on the team is out 26 Jun – 4 Jul. Replies in that window may take a day longer than usual."
  />;
}

window.OnboardingOne = OnboardingOne;
window.OnboardingTwo = OnboardingTwo;
window.OnboardingThree = OnboardingThree;
