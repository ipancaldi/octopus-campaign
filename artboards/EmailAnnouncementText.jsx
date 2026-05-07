// Plain text variant of the announcement email
function EmailAnnouncementText() {
  const text = `Subject: A simpler home for your Disguise tools
Preheader: One place. Every license. Less paperwork.

—

Hi Igor,

Managing your Designer, X1, RenderStream and Mapping Matter
setup just got quieter.

myDisguise is a single portal where you can:

  • See every product, license and renewal you own
  • Assign and reassign seats across your team in seconds
  • Resume Disguise Learn courses where you left off
  • Download installers, invoices and receipts in one click

Nothing changes about how your products work — just how
you manage them.

Open myDisguise:
https://my.disguise.one

Sign in with the email tied to your existing customer account.

—

disguise
87 Notting Hill Gate, London W11 3JZ

Manage email preferences: https://disguise.one/prefs
Unsubscribe: https://disguise.one/unsubscribe`;

  return (
    <div style={{ width: 600, background: '#FCFCFD', borderRadius: 12, border: '1px solid #EAECF0', overflow: 'hidden', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div style={{ padding: '12px 20px', background: '#F2F4F7', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #EAECF0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#667085' }}>description</span>
          <span style={{ fontSize: 12, color: '#475467', fontWeight: 600 }}>announcement.txt — plain-text variant</span>
        </div>
        <span style={{ fontSize: 11, color: '#98A2B3', fontFamily: 'IBM Plex Mono, ui-monospace, monospace' }}>UTF-8 · 738 chars</span>
      </div>
      <pre style={{ margin: 0, padding: '24px 28px', fontSize: 13, lineHeight: 1.6, color: '#101828', fontFamily: 'IBM Plex Mono, ui-monospace, Menlo, monospace', whiteSpace: 'pre-wrap' }}>{text}</pre>
    </div>
  );
}
window.EmailAnnouncementText = EmailAnnouncementText;
