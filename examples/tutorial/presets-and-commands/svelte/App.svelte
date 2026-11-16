<script lang="ts">
  /**
   * [EN] Mounts the Layout Presets and Command Palette (`Ctrl+K`) workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 레이아웃 프리셋(`presets`)과 커맨드 팔레트(`Ctrl+K`) 워크스페이스를 렌더링합니다.
   */
  import { RedDokiaIcons, type RedDokiaCommandItem, RedDokiaController } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema, presets } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  let controllerRef: RedDokiaController | null = null;

  // [EN] Custom application commands injected into the Command Palette (Ctrl+K)
  // [KO] 커맨드 팔레트(Ctrl+K)에 주입할 사용자 정의 애플리케이션 명령 목록
  const customCommands: RedDokiaCommandItem[] = [
    {
      id: 'cmd-run-profiler',
      label: 'Run Frame Profiler Capture',
      category: 'Diagnostics',
      shortcut: 'Alt+P',
      icon: RedDokiaIcons.Zap,
      action: () => controllerRef?.activateView('debugger'),
    },
    {
      id: 'cmd-clear-build-log',
      label: 'Focus Build Console',
      category: 'Build',
      icon: RedDokiaIcons.Terminal,
      action: () => controllerRef?.activateView('console'),
    },
  ];
</script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  presets={presets}
  commands={customCommands}
  showTopBar={true}
  showStatusBar={true}
  onReady={(ctrl: RedDokiaController) => (controllerRef = ctrl)}
/>
