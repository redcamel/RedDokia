var e=`<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { controller }: RedDokiaViewRenderProps = $props();
<\/script>

<div style="padding: 20px">
  <h3>Runtime Locale &amp; String Overrides</h3>
  <p style="font-size: 13px; opacity: 0.85">
    Active locale: <code>{controller.getLocale()}</code>
  </p>
  <div style="display: flex; gap: 8px; margin-bottom: 14px">
    <button type="button" onclick={() => controller.setLocale('ko')}>
      한국어 (ko)
    </button>
    <button type="button" onclick={() => controller.setLocale('en')}>
      English (en)
    </button>
  </div>
  <ul>
    <li>
      Right-click any tab header to compare Korean vs. English context menu
      labels immediately.
    </li>
    <li>
      Hover the close button (<code>×</code>) on the sibling tab to verify
      <code>localeStrings.closeTabTooltip</code> override.
    </li>
  </ul>
</div>
`;export{e as default};