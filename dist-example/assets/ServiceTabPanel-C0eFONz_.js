var e=`<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSpec }: RedDokiaViewRenderProps = $props();

  const title = $derived(viewSpec?.title ?? viewId);
  const isVerified = $derived(title.startsWith('[VERIFIED] '));
  const lastAction = $derived(
    (viewSpec?.params?.lastAction as string) ||
      'Right-click a tab header above to run a custom action'
  );
<\/script>

<div style="padding: 20px">
  <h3>{title}</h3>
  <p>
    Right-click any tab header above to open the extended context menu built
    with <code>getTabContextMenuItems</code>.
  </p>
  <ul>
    <li>
      <strong>Tab ID:</strong> <code>{viewId}</code>
    </li>
    <li>
      <strong>Verified Tag:</strong> <code>{isVerified ? 'ON' : 'OFF'}</code>
    </li>
    <li>
      <strong>Last Context Menu Action:</strong> <code>{lastAction}</code>
    </li>
  </ul>
  <p style="margin-top: 12px; opacity: 0.8">
    Custom items at the bottom of the right-click menu:
    <strong>Toggle [VERIFIED] Tag</strong> ·
    <strong>Highlight Tab Icon</strong> ·
    <strong>Reset Tab Metadata</strong> (disabled when unmodified).
  </p>
</div>
`;export{e as default};