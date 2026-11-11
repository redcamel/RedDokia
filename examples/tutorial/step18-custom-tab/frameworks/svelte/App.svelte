<script lang="ts">
  /**
   * [EN] Mounts the Custom Tab Renderer workspace in Svelte 5 using `mountTab`.
   * [KO] Svelte 5 환경에서 `mountTab` 훅으로 커스텀 탭 헤더를 렌더링합니다.
   */
  import type { RedDokiaTabMountHandler } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step18LayoutSchema } from './layoutSchema';
  import { step18ViewsSchema } from './viewsSchema';

  // [EN] Custom tab mount handler adding a health dot, latency badge, and active bar
  // [KO] 상태 점, 지연시간 배지, 활성 하단 바를 탭 헤더에 주입하는 커스텀 마운트 핸들러
  const mountTab: RedDokiaTabMountHandler = (
    tabEl,
    { viewId, viewSpec, isActive, close }
  ) => {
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
      ${isActive ? '<span style="position:absolute;left:8px;right:8px;bottom:0;height:2px;border-radius:2px;background:linear-gradient(90deg, var(--rd-accent), var(--rd-accent-teal));pointer-events:none;"></span>' : ''}
    `;
    tabEl.querySelector('[data-close]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      close();
    });
  };
</script>

<!--
  [EN] Pure grid mode with custom tab header rendering
  [KO] 커스텀 탭 헤더 렌더러가 적용된 그리드 구동
-->
<RedDokia
  views={step18ViewsSchema}
  defaultLayout={step18LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
  showEdgeBars={false}
  {mountTab}
/>
