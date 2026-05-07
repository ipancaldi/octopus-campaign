// CS talk track — outreach script for top-tier accounts
function TalkTrack() {
  const blocks = [
    { tag: 'Opening', accent: 'magenta', who: 'CSM', body: '"Hi [name] — Quick one. We\'ve just opened myDisguise to your account. It\'s the new portal for managing your licenses, renewals and training in one place — built with rental houses and multi-license teams in mind. Have you got 30 seconds for the why?"', meta: '≤ 25 sec · friendly, not promotional' },
    { tag: 'The why', accent: 'green', who: 'CSM', body: '"You\'ve got [X] active seats across Designer, X1 and RenderStream — and right now they live in different places. myDisguise pulls them into one view: bulk assign, transfer history, expiry forecasting, and Disguise Learn for your operators. Same products you have today — just less paperwork around them."', meta: 'Tailor [X] from account record · no comparisons' },
    { tag: 'The ask', accent: 'yellow', who: 'CSM', body: '"Two things would help us. One — check the licenses we\'ve pre-loaded match what you\'re running on the floor. Two — tell us what\'s missing for fleets your size. We want to hear it before we hear it."', meta: 'One ask, two parts. Avoid more.' },
    { tag: 'Handling — "We have a system"', accent: 'orange', who: 'CSM', body: '"Totally fair — most teams do. myDisguise won\'t replace your ops tooling. It replaces the email-and-PDF layer between you and us. Renewals, seat moves, invoices, downloads. The boring half-hour every month."', meta: 'Acknowledge → reframe → keep it specific' },
    { tag: 'Handling — "Just send it"', accent: 'purple', who: 'CSM', body: '"Will do. I\'ll fire over your sign-in link and a one-pager today. If you\'d like, I can hold a 15-minute walkthrough with whoever runs your licenses — no decks, just the screen."', meta: 'Always offer a person. Optional, not pushy.' },
    { tag: 'Close', accent: 'magenta', who: 'CSM', body: '"Appreciate the time. I\'ll check in once you\'ve had a poke around — tell me what to fix."', meta: 'Commit to a follow-up. Then actually do it.' },
  ];
  return (
    <div style={{ width: 1100, fontFamily: 'Inter, system-ui, sans-serif', background: '#FCFCFD', color: '#101828', borderRadius: 12, border: '1px solid #EAECF0', overflow: 'hidden' }}>
      <div style={{ padding: '24px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #EAECF0', background: '#F9FAFB' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img src={window.__assets('brandos/logo-mark.svg')} style={{ width: 24 }} alt="" />
          <div>
            <div style={{ fontSize: 11, color: '#667085', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>Internal · Customer Success</div>
            <div style={{ fontFamily: 'Aeonik, sans-serif', fontSize: 22, fontWeight: 500, color: '#101828', marginTop: 2 }}>myDisguise · 1:1 outreach talk track</div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: '#475467', textAlign: 'right' }}>
          <div>For top-tier rental & studio accounts (10+ seats)</div>
          <div style={{ marginTop: 2 }}>v1 · 30 June 2026 · Owner: Phivos</div>
        </div>
      </div>

      <div style={{ padding: 40, display: 'grid', gridTemplateColumns: '180px 1fr', gap: 32 }}>
        <div>
          <div style={{ fontSize: 11, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Goal</div>
          <p style={{ marginTop: 8, fontSize: 13, lineHeight: 1.5, color: '#344054' }}>Get the customer logged in once and confirming their license inventory. That's the activation — not a sale.</p>

          <div style={{ marginTop: 24, fontSize: 11, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Tone</div>
          <p style={{ marginTop: 8, fontSize: 13, lineHeight: 1.5, color: '#344054' }}>Calm, useful, in-base. We're not selling. We're tidying up the experience they already pay for.</p>

          <div style={{ marginTop: 24, fontSize: 11, color: '#667085', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>Don't say</div>
          <ul style={{ margin: '8px 0 0', paddingLeft: 16, fontSize: 12, lineHeight: 1.6, color: '#475467' }}>
            <li>"introducing", "launch", "revolutionary"</li>
            <li>Competitive comparisons</li>
            <li>"We've simplified everything" (we haven't)</li>
          </ul>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {blocks.map((b, i) => (
            <div key={b.tag} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, padding: '20px 0', borderTop: i ? '1px solid #EAECF0' : 'none' }}>
              <div>
                <span className={`chip chip--${b.accent}`}>{b.tag}</span>
                <div style={{ marginTop: 8, fontSize: 11, color: '#667085' }}>{b.who}</div>
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: '#101828' }}>{b.body}</p>
                <div style={{ marginTop: 8, fontSize: 11, color: '#667085', fontStyle: 'italic' }}>{b.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
window.TalkTrack = TalkTrack;
