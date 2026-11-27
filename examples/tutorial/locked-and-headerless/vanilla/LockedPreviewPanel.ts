import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Tracks live `showHeader` and `locked` flags of its host group via `geometry.groupRects[groupId]?.node`.
 * [KO] `geometry.groupRects[groupId]?.node`로 현재 그룹의 `showHeader` 및 `locked` 상태를 실시간 추적합니다.
 */
export default function LockedPreviewPanel(
  container: HTMLElement,
  initialCtx: RedDokiaViewRenderProps
) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Locked &amp; Headerless Preview</h3>
      <ul>
        <li>Live state: <code data-show-header></code> · <code data-locked></code></li>
        <li><code>showHeader: false</code> — Hides the tab bar for chromeless kiosk or live preview areas.</li>
        <li><code>locked: true</code> — Blocks incoming tab drops, tab drags, and accidental closes.</li>
      </ul>
    </div>
  `;

  const showHeaderEl = container.querySelector('[data-show-header]')!;
  const lockedEl = container.querySelector('[data-locked]')!;

  const render = (ctx: RedDokiaViewRenderProps) => {
    // [EN] Read live group flags directly from the solved geometry node
    // [KO] 현재 그룹 노드에서 `showHeader`와 `locked` 상태를 실시간으로 읽습니다
    const groupNode = ctx.groupId
      ? ctx.geometry.groupRects[ctx.groupId]?.node
      : undefined;
    showHeaderEl.textContent = `showHeader: ${String(groupNode?.showHeader !== false)}`;
    lockedEl.textContent = `locked: ${String(Boolean(groupNode?.locked))}`;
  };

  render(initialCtx);
  return { update: render };
}
