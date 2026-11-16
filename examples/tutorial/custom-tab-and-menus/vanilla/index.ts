import { RedDokiaIcons, RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;
let seq = 1;

/**
 * [EN] Mounts the Custom Tab (`renderTab`), Group Header Actions (`renderGroupHeaderActions`), and Tab Context Menu (`getTabContextMenuItems`) workspace into `container`.
 * [KO] 커스텀 탭 렌더러(`renderTab`), 그룹 헤더 버튼(`renderGroupHeaderActions`), 탭 우클릭 메뉴(`getTabContextMenuItems`)가 결합된 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  showGroupHeaderActions: true,
  onDuplicateView: (sourceViewId) => ({
    id: `${sourceViewId}-dup-${++seq}`,
    templateId: 'api-gateway',
    title: `Replica #${seq}`,
    icon: RedDokiaIcons.Activity,
    params: { status: 'healthy', latency: '6ms' },
  }),
  renderTab: (tabEl, { viewId, viewSpec, close }) => {
    const status = String(viewSpec?.params?.status ?? 'healthy');
    const latency = String(viewSpec?.params?.latency ?? '');
    const dotColor =
      status === 'critical'
        ? 'var(--rd-color-danger, #fb7185)'
        : status === 'warning'
          ? 'var(--rd-color-warning, #fbbf24)'
          : 'var(--rd-color-success, #34d399)';

    tabEl.innerHTML = `
      <span style="width:8px;height:8px;border-radius:50%;flex-shrink:0;background:${dotColor};"></span>
      <span class="rd-tab-title rd-tab__title">${viewSpec?.title ?? viewId}</span>
      ${latency ? `<span style="padding:1px 6px;border-radius:5px;border:1px solid var(--rd-border);background:var(--rd-panel-bg);color:var(--rd-text-muted);font-family:var(--rd-font-mono);font-size:12px;font-weight:600;line-height:1.3;">${latency}</span>` : ''}
      <button type="button" class="rd-tab-close rd-tab__btn rd-tab__btn--close" data-close>×</button>
    `;
    tabEl.querySelector('[data-close]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      close();
    });
  },
  renderGroupHeaderActions: (slotEl, initialProps) => {
    let currentProps = initialProps;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '+ New Tab';
    btn.style.cssText =
      'height:26px;padding:0 10px;display:inline-flex;align-items:center;border-radius:6px;border:1px solid var(--rd-border);background:var(--rd-panel-bg);color:var(--rd-accent-teal);font-family:var(--rd-font-mono);font-size:12px;font-weight:600;cursor:pointer;';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      seq += 1;
      currentProps.controller.openView(`service-node-${seq}`, {
        templateId: 'api-gateway',
        targetGroupId: currentProps.group.id,
        title: `Worker #${seq}`,
        icon: RedDokiaIcons.Activity,
        params: { status: 'healthy', latency: '8ms' },
      });
    });
    slotEl.appendChild(btn);
    return {
      update: (next) => {
        currentProps = next;
      },
    };
  },
  getTabContextMenuItems: ({ viewId, viewSpec, controller }) => [
    {
      id: 'toggle-verified-tag',
      label: 'Toggle [VERIFIED] Tag',
      icon: RedDokiaIcons.CheckCircle2,
      dividerBefore: true,
      action: () => {
        const current = viewSpec?.title || viewId;
        const nextTitle = current.startsWith('[VERIFIED] ')
          ? current.replace('[VERIFIED] ', '')
          : `[VERIFIED] ${current}`;
        controller.renameView(viewId, nextTitle);
      },
    },
  ],
});
