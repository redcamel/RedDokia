import { RedDokiaIcons, RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;
let seq = 1;

/**
 * [EN] Mounts the Group Header Actions (`renderGroupHeaderActions`), Tab Context Menu (`getTabContextMenuItems`), and View Duplication (`onDuplicateView`) workspace into `container`.
 * [KO] 그룹 헤더 버튼(`renderGroupHeaderActions`), 탭 우클릭 메뉴(`getTabContextMenuItems`), 뷰 복제(`onDuplicateView`)가 결합된 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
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
        controller.updateView(viewId, { title: nextTitle });
      },
    },
  ],
});
