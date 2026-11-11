import type {
  DockZone,
  RedDokiaLayoutState,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

const ZONES: DockZone[] = ['left', 'top', 'center', 'bottom', 'right'];

function findSiblingGroupId(
  layoutState: RedDokiaLayoutState,
  groupId: string | null
): string | null {
  const stack = [...layoutState.rootGrid.children];
  while (stack.length > 0) {
    const node = stack.shift()!;
    if (node.type === 'group' && node.id !== groupId) return node.id;
    if (node.type === 'split') stack.push(...node.children);
  }
  return null;
}

/**
 * [EN] Pure DOM panel mount handler for testing 5-zone Compass Docking and Root-Edge splits.
 * [KO] 5-Zone 나침반 도킹 및 루트 외곽 분할을 시연하는 순수 DOM 마운트 핸들러입니다.
 */
const CompassDockingPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;
  const accent = (initialProps.viewSpec?.params?.accent as string) || 'var(--rd-accent)';
  const badgeText = (initialProps.viewSpec?.params?.badgeText as string) || 'PANEL';

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-pill" style="border: 1px solid ${accent}; color: ${accent}">${badgeText}</span>
        <span class="rd-panel-mono-meta" data-meta></span>
      </div>
      <div class="rd-panel-col">
        <div class="rd-panel-title" data-title>${initialProps.viewSpec?.title ?? initialProps.viewId}</div>
        <div class="rd-panel-body">
          Drag any tab over a panel to reveal the 5-Zone Compass Overlay, or drag near outer borders for Root-Edge splits.
        </div>
      </div>
      <div style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; flex-direction: column; gap: 10px">
        <div class="rd-panel-mono-meta" data-target-label></div>
        <div class="rd-panel-row">
          ${ZONES.map(
            zone =>
              `<button type="button" data-zone="${zone}" class="rd-panel-btn rd-panel-btn--mono">${zone.toUpperCase()}</button>`
          ).join('')}
          <button type="button" data-root-bottom class="rd-panel-btn rd-panel-btn--mono">ROOT BOTTOM</button>
          <button type="button" data-reset class="rd-panel-btn rd-panel-btn--mono" style="color: var(--rd-accent-teal)">Reset</button>
        </div>
      </div>
    </div>
  `;

  const metaEl = container.querySelector('[data-meta]')!;
  const titleEl = container.querySelector('[data-title]')!;
  const targetLabelEl = container.querySelector('[data-target-label]')!;
  const zoneButtons = Array.from(
    container.querySelectorAll<HTMLButtonElement>('[data-zone]')
  );

  // [EN] Bind 5-zone compass dock buttons
  // [KO] 5개 나침반 영역 도킹 버튼 이벤트 바인딩
  for (const btn of zoneButtons) {
    const zone = btn.getAttribute('data-zone') as DockZone;
    btn.addEventListener('click', () => {
      const siblingId = findSiblingGroupId(
        currentProps.layoutState,
        currentProps.groupId
      );
      if (siblingId) {
        currentProps.controller.dockViewToGroup(
          currentProps.viewId,
          siblingId,
          zone
        );
      }
    });
  }

  container
    .querySelector('[data-root-bottom]')!
    .addEventListener('click', () => {
      currentProps.controller.dockViewToRootEdge(currentProps.viewId, 'bottom');
    });

  container.querySelector('[data-reset]')!.addEventListener('click', () => {
    currentProps.controller.resetLayout();
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    metaEl.textContent = `${p.groupId ?? 'floating'} · ${Math.round(p.width)}×${Math.round(p.height)}px`;
    titleEl.textContent = p.viewSpec?.title ?? p.viewId;
    const siblingId = findSiblingGroupId(p.layoutState, p.groupId);
    targetLabelEl.textContent = `PROGRAMMATIC COMPASS DOCK (${siblingId ?? 'same group'})`;
    for (const btn of zoneButtons) {
      btn.disabled = !siblingId;
      btn.style.opacity = siblingId ? '' : '0.5';
      btn.style.cursor = siblingId ? '' : 'not-allowed';
    }
  };

  syncDOM(initialProps);

  return {
    update: nextProps => {
      syncDOM(nextProps);
    },
  };
};

export default CompassDockingPanel;
