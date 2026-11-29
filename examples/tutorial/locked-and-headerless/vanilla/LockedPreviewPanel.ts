import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Tracks and toggles live `showHeader` and `locked` flags of its host group via `geometry` and `controller`.
 * [KO] `geometry`와 `controller`를 통해 현재 그룹의 `showHeader`·`locked` 상태를 실시간 표시하고 토글합니다.
 */
export default function LockedPreviewPanel(
  container: HTMLElement,
  initialCtx: RedDokiaViewRenderProps
) {
  let currentCtx = initialCtx;

  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Locked &amp; Headerless Preview</h3>
      <p style="margin: 0 0 12px; opacity: 0.85">
        This group starts with <code>showHeader: false</code> and <code>locked: true</code>
        (live: <code data-show-header></code> · <code data-locked></code>).
        It hides the tab bar and blocks incoming drops or accidental closes.
      </p>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px">
        <button type="button" data-header></button>
        <button type="button" data-lock></button>
      </div>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Unlock the group, then drag the left tab here to see drops re-enabled.
      </p>
    </div>
  `;

  const showHeaderEl = container.querySelector('[data-show-header]')!;
  const lockedEl = container.querySelector('[data-locked]')!;
  const headerBtn = container.querySelector<HTMLButtonElement>('[data-header]')!;
  const lockBtn = container.querySelector<HTMLButtonElement>('[data-lock]')!;

  const getFlags = (ctx: RedDokiaViewRenderProps) => {
    const targetGroupId = ctx.groupId ?? 'kiosk-preview';
    const groupNode = ctx.geometry.groupRects[targetGroupId]?.node;
    return {
      targetGroupId,
      showHeader: groupNode?.showHeader !== false,
      locked: Boolean(groupNode?.locked),
    };
  };

  headerBtn.addEventListener('click', () => {
    const { targetGroupId, showHeader } = getFlags(currentCtx);
    currentCtx.controller.setGroupOptions(targetGroupId, {
      showHeader: !showHeader,
    });
  });

  lockBtn.addEventListener('click', () => {
    const { targetGroupId } = getFlags(currentCtx);
    currentCtx.controller.toggleLockGroup(targetGroupId);
  });

  const render = (ctx: RedDokiaViewRenderProps) => {
    currentCtx = ctx;
    const { showHeader, locked } = getFlags(ctx);
    showHeaderEl.textContent = `showHeader: ${String(showHeader)}`;
    lockedEl.textContent = `locked: ${String(locked)}`;
    headerBtn.textContent = showHeader ? 'Hide Header' : 'Show Header';
    lockBtn.textContent = locked ? 'Unlock Group' : 'Lock Group';
  };

  render(initialCtx);
  return { update: render };
}
