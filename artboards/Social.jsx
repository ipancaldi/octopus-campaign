// Social posts — LinkedIn 1:1 and 16:9 cards
function SocialSquare() {
  return (
    <div style={{ width: 540, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* LinkedIn-style post card */}
      <div style={{ background: '#FFFFFF', borderRadius: 12, border: '1px solid #EAECF0', overflow: 'hidden' }}>
        <div style={{ padding: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{ width: 48, height: 48, borderRadius: 6, background: '#101828', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src={window.__assets('brandos/logo-mark-white.svg')} style={{ width: 26 }} alt="" />
          </div>
          <div>
            <div style={{ fontSize: 14, color: '#101828', fontWeight: 600 }}>disguise</div>
            <div style={{ fontSize: 12, color: '#667085' }}>132,408 followers · 3h · <span className="material-symbols-outlined" style={{ fontSize: 12, verticalAlign: 'middle' }}>public</span></div>
          </div>
        </div>
        <div style={{ padding: '0 16px 16px', fontSize: 14, color: '#101828', lineHeight: 1.5 }}>
          Your Disguise tools, in one quiet place.<br/>
          myDisguise is now live for every customer — manage licenses, renewals and training without the spreadsheet.<br/>
          <span style={{ color: '#0A66C2' }}>my.disguise.one</span>
        </div>
        {/* The actual social image — 1:1 */}
        <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1', background: '#000000', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, background: `#000 url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 30%, rgba(0,0,0,0.85) 100%)' }} />
          {/* Diamond mark watermark */}
          <div style={{ position: 'absolute', right: -60, bottom: -60, width: 320, height: 320, transform: 'rotate(45deg)', border: '1px solid rgba(255,109,240,0.4)', borderRadius: 24 }} />
          <div style={{ position: 'absolute', left: 36, top: 36 }}>
            <span className="chip chip--magenta">Now live</span>
          </div>
          <div style={{ position: 'absolute', left: 36, bottom: 36, right: 36 }}>
            <div style={{ fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 56, lineHeight: 1.0, letterSpacing: '-0.025em', color: '#FFFFFF' }}>
              Your tools.<br/>Your licenses.<br/><span style={{ color: 'var(--accent-magenta)', fontWeight: 400 }}>One place.</span>
            </div>
            <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 18 }} alt="" />
              <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 12, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.04em' }}>my.disguise.one</div>
            </div>
          </div>
        </div>
        <div style={{ padding: 12, display: 'flex', gap: 24, color: '#475467', fontSize: 13, borderTop: '1px solid #F2F4F7' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span className="material-symbols-outlined" style={{ fontSize: 18 }}>thumb_up</span> Like</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span className="material-symbols-outlined" style={{ fontSize: 18 }}>chat_bubble</span> Comment</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span className="material-symbols-outlined" style={{ fontSize: 18 }}>repeat</span> Repost</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span className="material-symbols-outlined" style={{ fontSize: 18 }}>send</span> Send</span>
        </div>
      </div>
    </div>
  );
}

function SocialWide() {
  // 16:9 social asset
  return (
    <div style={{ width: 960, height: 540, position: 'relative', background: '#101828', overflow: 'hidden', borderRadius: 12, border: '1px solid #344054', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ position: 'absolute', inset: 0, background: `#000 url(${window.__assets('brandos/kv-octopus.png')}) center/cover` }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.0) 100%)' }} />
      {/* Diamond accents */}
      <div style={{ position: 'absolute', right: 60, top: 80, width: 220, height: 220, transform: 'rotate(45deg)', border: '1px solid rgba(107,255,220,0.35)', borderRadius: 16 }} />
      <div style={{ position: 'absolute', right: 120, top: 140, width: 100, height: 100, transform: 'rotate(45deg)', border: '1px solid rgba(255,109,240,0.45)', borderRadius: 8 }} />

      <div style={{ position: 'absolute', left: 56, top: 48 }}>
        <img src={window.__assets('brandos/logo-landscape-white.svg')} style={{ height: 24 }} alt="" />
      </div>
      <div style={{ position: 'absolute', left: 56, bottom: 56, right: 56 }}>
        <span className="chip chip--green">For customers · now live</span>
        <div style={{ marginTop: 20, fontFamily: 'Aeonik, sans-serif', fontWeight: 300, fontSize: 78, lineHeight: 1.0, letterSpacing: '-0.025em', color: '#FFFFFF', maxWidth: 720 }}>
          Less paperwork.<br/><span style={{ color: 'var(--accent-magenta)', fontWeight: 400 }}>More show.</span>
        </div>
        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontSize: 16, color: '#D0D5DD', maxWidth: 460 }}>myDisguise · the new self-service portal for your licenses, subscriptions and training.</div>
          <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 13, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.04em' }}>my.disguise.one →</div>
        </div>
      </div>
    </div>
  );
}
window.SocialSquare = SocialSquare;
window.SocialWide = SocialWide;
