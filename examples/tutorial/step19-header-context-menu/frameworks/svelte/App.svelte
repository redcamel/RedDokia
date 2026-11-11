<script lang="ts">
  /**
   * [EN] Mounts the Group Header Actions & Tab Context Menu workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 그룹 헤더 액션 슬롯과 탭 우클릭 메뉴 확장이 적용된 워크스페이스를 렌더링합니다.
   */
  import type { RedDokiaGroupHeaderActionsMountHandler } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step19LayoutSchema } from './layoutSchema';
  import { step19ViewsSchema } from './viewsSchema';

  let seq = 2;

  const mountGroupHeaderActions: RedDokiaGroupHeaderActionsMountHandler = (
    slotEl,
    initialProps
  ) => {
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
  };
</script>

<!--
  [EN] Pure grid mode with custom group header actions and tab context menu items
  [KO] 커스텀 그룹 헤더 버튼과 탭 컨텍스트 메뉴 확장이 적용된 그리드 구동
-->
<RedDokia
  views={step19ViewsSchema}
  defaultLayout={step19LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
  showEdgeBars={false}
  {mountGroupHeaderActions}
/>
