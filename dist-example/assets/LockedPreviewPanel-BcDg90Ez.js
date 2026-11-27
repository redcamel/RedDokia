var e=`export default function LockedPreviewPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Locked &amp; Headerless Preview</h3>
      <ul>
        <li>
          <code>showHeader: false</code> — Hides the tab bar for chromeless
          kiosk or live preview areas.
        </li>
        <li>
          <code>locked: true</code> — Blocks incoming tab drops, tab drags, and
          accidental closes.
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};