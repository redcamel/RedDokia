<!--
  [EN] Uses `locked: true` to block drops/closes and `showHeader: false` for chromeless canvas/preview panels.
  [KO] `locked: true`로 탭 이동·닫기를 잠그고, `showHeader: false`로 탭 바 없는 순수 뷰포트를 구성합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { controller }: RedDokiaViewRenderProps = $props();
  let isHeaderVisible = $state(false);

  function toggleHeader() {
    const shouldShowHeader = !isHeaderVisible;
    isHeaderVisible = shouldShowHeader;
    controller.setGroupOptions('kiosk-preview', { showHeader: shouldShowHeader });
  }
</script>

<div style="padding: 20px">
  <h3>Editable Group</h3>
  <p>
    Try dragging this tab over the right preview panel — drops are blocked while
    <code>locked: true</code> is active.
  </p>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button type="button" onclick={toggleHeader}>
      Toggle Right Header ({isHeaderVisible ? 'SHOWN' : 'HIDDEN'})
    </button>
    <button
      type="button"
      onclick={() => controller.toggleLockGroup('kiosk-preview')}
    >
      Toggle Right Lock
    </button>
  </div>
</div>
