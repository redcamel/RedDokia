import { createRedDokia } from 'reddokia';
import { step19LayoutSchema } from '../../layoutSchema';
import { step19ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;
let seq = 2;

/**
 * [EN] Mounts the Group Header Actions & Tab Context Menu workspace directly into `container`.
 * [KO] 그룹 헤더 액션(`renderGroupHeaderActions`) 및 탭 컨텍스트 메뉴 확장을 구성하여 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step19ViewsSchema,
  defaultLayout: step19LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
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
      currentProps.controller.openView(`hcm-dynamic-${seq}`, {
        templateId: 'hcm-task-1',
        targetGroupId: currentProps.group.id,
        title: `Task #${seq}`,
        icon: 'Sparkles',
        closable: true,
      });
    });
    slotEl.appendChild(btn);
    return {
      update: (next) => {
        currentProps = next;
      },
    };
  },
});
