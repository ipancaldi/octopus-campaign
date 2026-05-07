// In-platform prompts — welcome state, action nudge, renewal trigger
function PromptCard({ children, label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span style={{ fontSize: 11, color: '#667085', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>{label}</span>
      {children}
    </div>
  );
}

function InPlatformPrompts() {
  return (
    <div style={{ width: 1080, padding: 32, background: '#0A0F1B', borderRadius: 12, border: '1px solid #344054', fontFamily: 'Inter, system-ui, sans-serif', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>

      {/* Welcome state — full-width modal */}
      <PromptCard label="01 · First-run welcome state">
        <div style={{ position: 'relative', height: 360, background: '#101828', borderRadius: 10, border: '1px solid #344054', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 80% 20%, rgba(255,109,240,0.18), transparent 50%)` }} />
          <div style={{ position: 'absolute', left: 32, top: 28, right: 32, bottom: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <img src={window.__assets('brandos/logo-mark-white.svg')} style={{ width: 24, height: 24 }} alt="" />
              <div style={{ marginTop: 24, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 38, lineHeight: 1.05, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                Welcome to <span style={{ color: 'var(--accent-magenta)', fontWeight: 400 }}>myDisguise</span>, Igor.
              </div>
              <div style={{ marginTop: 14, fontSize: 14, color: '#98A2B3', maxWidth: 480 }}>Your purchases, licenses and training — pre-loaded and ready. Two minutes to confirm and you're set.</div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <a href="#" className="btn btn--primary" style={{ padding: '12px 18px', fontSize: 13 }}>Take the tour</a>
              <a href="#" className="btn btn--ghost" style={{ padding: '12px 18px', fontSize: 13 }}>Skip — I'll explore</a>
            </div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: '#667085' }}>Shown once per user · ≤ 14 words headline</div>
      </PromptCard>

      {/* Right column: 3 stacked nudges */}
      <PromptCard label="02 · Action nudges & renewal triggers">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Toast — assign license */}
          <div style={{ background: '#1D2939', border: '1px solid #344054', borderRadius: 8, padding: 14, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--accent-magenta)', fontSize: 20 }}>vpn_key</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: '#FFFFFF', fontWeight: 600 }}>2 Designer Pro seats unassigned</div>
              <div style={{ fontSize: 12, color: '#98A2B3', marginTop: 2 }}>Put them on a teammate — takes 10 seconds.</div>
            </div>
            <a href="#" style={{ color: 'var(--accent-magenta)', fontSize: 12, fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}>Assign →</a>
          </div>
          {/* Renewal warning */}
          <div style={{ background: '#1D2939', border: '1px solid #344054', borderRadius: 8, padding: 14, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--accent-orange)', fontSize: 20 }}>schedule</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: '#FFFFFF', fontWeight: 600 }}>RenderStream renews in 14 days</div>
              <div style={{ fontSize: 12, color: '#98A2B3', marginTop: 2 }}>Confirm billing now — no show-day surprises.</div>
            </div>
            <a href="#" style={{ color: 'var(--accent-orange)', fontSize: 12, fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}>Review →</a>
          </div>
          {/* Learn nudge */}
          <div style={{ background: '#1D2939', border: '1px solid #344054', borderRadius: 8, padding: 14, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--accent-yellow)', fontSize: 20 }}>school</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: '#FFFFFF', fontWeight: 600 }}>Pick up RenderStream Essentials</div>
              <div style={{ fontSize: 12, color: '#98A2B3', marginTop: 2 }}>You're 40% through. Resume the next module.</div>
            </div>
            <a href="#" style={{ color: 'var(--accent-yellow)', fontSize: 12, fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}>Resume →</a>
          </div>
          {/* Empty state */}
          <div style={{ background: '#1D2939', border: '1px dashed #344054', borderRadius: 8, padding: 18, textAlign: 'center' }}>
            <div style={{ fontSize: 13, color: '#FFFFFF', fontWeight: 600 }}>Nothing needs you right now.</div>
            <div style={{ fontSize: 12, color: '#98A2B3', marginTop: 4 }}>We'll surface things as they come up.</div>
          </div>
          {/* Inline banner */}
          <div style={{ background: 'rgba(255,109,240,0.08)', border: '1px solid rgba(255,109,240,0.25)', borderRadius: 8, padding: 14, display: 'flex', gap: 12, alignItems: 'center' }}>
            <span className="material-symbols-outlined" style={{ color: 'var(--accent-magenta)', fontSize: 20 }}>card_giftcard</span>
            <div style={{ flex: 1, fontSize: 13, color: '#FFFFFF' }}>You have a gifted Mapping Matter 2 license waiting.</div>
            <a href="#" style={{ color: 'var(--accent-magenta)', fontSize: 12, fontWeight: 600, textDecoration: 'none' }}>Claim →</a>
          </div>
        </div>
        <div style={{ fontSize: 12, color: '#667085' }}>Each ≤ 15 words, action-led, single CTA.</div>
      </PromptCard>
    </div>
  );
}
window.InPlatformPrompts = InPlatformPrompts;
