<script lang="ts">
  /**
   * [EN] Mounts the Command Palette (`Ctrl+K`) and Layout Presets workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 커맨드 팔레트(`Ctrl+K`) 및 레이아웃 프리셋 워크스페이스를 렌더링합니다.
   */
  import type { RedDokiaCommandItem, RedDokiaController } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step10LayoutSchema, step10Presets } from './layoutSchema';
  import { step10ViewsSchema } from './viewsSchema';

  let controllerRef: RedDokiaController | null = null;

  // [EN] Custom application commands injected into the Command Palette (Ctrl+K)
  // [KO] 커맨드 팔레트(Ctrl+K)에 주입할 사용자 정의 애플리케이션 명령 목록
  const customCommands: RedDokiaCommandItem[] = [
    {
      id: 'cmd-run-profiler',
      label: 'Run Frame Profiler Capture',
      category: 'Diagnostics',
      shortcut: 'Alt+P',
      icon: 'Zap',
      action: () => controllerRef?.activateView('preset-debugger'),
    },
    {
      id: 'cmd-clear-build-log',
      label: 'Focus Build Console',
      category: 'Build',
      icon: 'Terminal',
      action: () => controllerRef?.activateView('preset-console'),
    },
  ];
</script>

<!--
  [EN] Workspace with TopBar layout preset switcher and Command Palette enabled
  [KO] 상단바(TopBar) 레이아웃 프리셋 스위처와 커맨드 팔레트가 활성화된 워크스페이스
-->
<RedDokia
  views={step10ViewsSchema}
  defaultLayout={step10LayoutSchema}
  presets={step10Presets}
  commands={customCommands}
  showTopBar={true}
  showStatusBar={true}
  onReady={(ctrl: RedDokiaController) => (controllerRef = ctrl)}
/>
