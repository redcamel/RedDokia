<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `groupId` via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 현재 소속된 `groupId`를 주입받습니다
  let { groupId }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Secondary Doc</strong>
  <div class="rd-panel-mono-card">Hosted in group: {groupId}</div>
</div>
