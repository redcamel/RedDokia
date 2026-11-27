var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

export default function LocaleStudioPanel({
  controller,
}: RedDokiaViewRenderProps) {
  const activeLocale = controller.getLocale();

  return (
    <div style={{ padding: 20 }}>
      <h3>Runtime Locale &amp; String Overrides</h3>
      <p style={{ fontSize: 13, opacity: 0.85 }}>
        Active locale: <code>{activeLocale}</code>
      </p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <button type="button" onClick={() => controller.setLocale('ko')}>
          한국어 (ko)
        </button>
        <button type="button" onClick={() => controller.setLocale('en')}>
          English (en)
        </button>
      </div>
      <ul>
        <li>
          Right-click any tab header to compare Korean vs. English context menu
          labels immediately.
        </li>
        <li>
          Hover the close button (<code>×</code>) on the sibling tab to verify{' '}
          <code>localeStrings.closeTabTooltip</code> override.
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};