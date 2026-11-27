<!--
  [EN] Tracks live pixel dimensions (`width`, `height`) and tab visibility (`active`, `visible`) via props and `onViewResize`.
  [KO] 뷰 props(`width`, `height`, `active`, `visible`)와 `onViewResize`로 리사이즈·가시성 라이프사이클을 추적합니다.
-->
<script lang="ts">
  import { RedDokia, type RedDokiaResizeEvent } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  let lastResize = $state<RedDokiaResizeEvent | null>(null);
</script>

<div style="width: 100%; height: 100%; display: flex; flex-direction: column">
  <header
    style="
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 12px;
      border-bottom: 1px solid var(--rd-border);
      background: var(--rd-group-header-bg);
      font-size: 12.5px;
    "
  >
    <span>Last <code>onViewResize</code>:</span>
    <strong>
      {lastResize
        ? `${lastResize.viewId} → ${Math.round(lastResize.width)} × ${Math.round(lastResize.height)}px`
        : 'Drag the center sash to observe resize events'}
    </strong>
  </header>
  <div style="flex: 1; min-height: 0">
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      onViewResize={(evt) => {
        lastResize = evt;
      }}
    />
  </div>
</div>
