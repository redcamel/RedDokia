<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../panelStyles.css';

  // [EN] Receives live `viewSpec` and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 실시간 뷰 스펙(`viewSpec`)과 제어 API(`controller`)를 주입받습니다
  let { viewSpec, controller }: RedDokiaViewRenderProps = $props();

  let content = $state('{\n  "msaa": 4,\n  "hdrToneMapping": "aces"\n}');
  const isDirty = $derived(Boolean(viewSpec?.dirty));
</script>

<div class="rd-panel-root">
  <div class="rd-panel-row-between">
    <div class="rd-panel-row">
      <span class="rd-panel-title">AppConfig.json</span>
      <span
        class="rd-panel-pill"
        style={`color: ${isDirty ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)'}`}
      >
        {isDirty ? '● Unsaved' : '✓ Saved'}
      </span>
    </div>
    <!--
      [EN] Clear the dirty indicator on the 'config-doc' tab
      [KO] 'config-doc' 탭의 미저장(dirty) 표시 해제
    -->
    <button
      type="button"
      class={isDirty ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn'}
      style={isDirty ? undefined : 'border-color: var(--rd-border); color: var(--rd-text-muted)'}
      onclick={() => controller.setViewDirty('config-doc', false)}
    >
      Save Changes
    </button>
  </div>

  <!--
    [EN] Typing in the editor marks the tab as dirty (`dirty: true`)
    [KO] 에디터 내용을 수정하면 즉시 탭을 미저장 상태(`dirty: true`)로 전환
  -->
  <textarea
    value={content}
    oninput={e => {
      content = (e.currentTarget as HTMLTextAreaElement).value;
      controller.setViewDirty('config-doc', true);
    }}
    class="rd-panel-textarea"
  ></textarea>
</div>
