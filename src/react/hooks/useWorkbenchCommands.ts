import { useMemo } from 'react';
import type {
  EdgeSlot,
  LayoutOrientation,
  RedDokiaCommandItem,
  RedDokiaLayoutPreset,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState,
  RedDokiaLocaleStrings,
  RedDokiaTheme,
  RedDokiaViewSpec
} from '../../core/types';
import { compileLayoutSchema } from '../../core/treeOps';

/**
 * Parameters for the {@link useWorkbenchCommands} hook.
 * @ko {@link useWorkbenchCommands} 훅에 전달되는 파라미터 인터페이스입니다.
 */
export interface UseWorkbenchCommandsParams {
  viewIds: string[];
  views: Record<string, RedDokiaViewSpec>;
  activeGroupId: string;
  maximizedGroupId: string | null;
  themeList: RedDokiaTheme[];
  presets?: RedDokiaLayoutPreset[];
  defaultLayout: RedDokiaLayoutSchema;
  /**
   * Additional host-defined commands appended to the built-in command palette registry.
   * @ko 내장 커맨드 팔레트 목록 뒤에 추가할 호스트 애플리케이션 정의 명령어 배열입니다.
   */
  externalCommands?: RedDokiaCommandItem[];
  commandQuery: string;
  localeStrings?: RedDokiaLocaleStrings;
  openViewInDocumentGroup: (viewId: string) => void;
  quickSplitGroup: (groupId: string, direction: LayoutOrientation) => void;
  toggleMaximizeGroup: (groupId?: string) => void;
  toggleEdgeSlot: (slot: EdgeSlot) => void;
  toggleEdgeSlotDrawer: (slot: EdgeSlot) => void;
  focusAdjacentGroup?: (
    direction: 'left' | 'right' | 'up' | 'down'
  ) => string | null;
  resetLayout: () => void;
  undoLayout: () => boolean;
  redoLayout: () => boolean;
  setLayoutState: React.Dispatch<React.SetStateAction<RedDokiaLayoutState>>;
  showToast: (msg: string) => void;
}

/**
 * Builds and filters the command palette registry from registered views, layout actions, themes, presets, and custom commands.
 * @ko 등록된 뷰, 레이아웃 제어 액션, 테마, 프리셋 및 외부 커스텀 명령어를 조합하여 커맨드 팔레트 목록을 생성하고 검색어로 필터링하는 훅입니다.
 *
 * @param params - Registered views, themes, presets, search query, and workbench action callbacks.
 * @ko @param params - 뷰, 테마, 프리셋, 현재 검색 쿼리 및 워크벤치 제어 콜백 객체입니다.
 * @returns The full command list and the query-filtered command list.
 * @ko @returns 전체 명령어 배열(`allCommands`)과 검색어로 필터링된 명령어 배열(`filteredCommands`)을 반환합니다.
 */
export function useWorkbenchCommands({
  viewIds,
  views,
  activeGroupId,
  maximizedGroupId,
  themeList,
  presets,
  defaultLayout,
  externalCommands,
  commandQuery,
  localeStrings,
  openViewInDocumentGroup,
  quickSplitGroup,
  toggleMaximizeGroup,
  toggleEdgeSlot,
  toggleEdgeSlotDrawer,
  focusAdjacentGroup,
  resetLayout,
  undoLayout,
  redoLayout,
  setLayoutState,
  showToast
}: UseWorkbenchCommandsParams) {
  const allCommands = useMemo<RedDokiaCommandItem[]>(() => {
    const list: RedDokiaCommandItem[] = [];
    const openPrefix = localeStrings?.cmdOpenViewPrefix || '뷰 열기';
    for (let i = 0; i < viewIds.length; i++) {
      const vId = viewIds[i];
      const v = views[vId];
      list.push({
        id: `open-view-${vId}`,
        label: `${openPrefix}: ${v?.title || vId}`,
        category: 'View',
        icon: v?.icon || 'Code2',
        action: () => openViewInDocumentGroup(vId)
      });
    }
    list.push(
      {
        id: 'cmd-undo-layout',
        label:
          localeStrings?.undoLayout || '레이아웃 실행 취소 (Undo Layout)',
        category: 'Layout',
        icon: 'Undo2',
        shortcut: 'Alt+Z',
        action: () => {
          undoLayout();
        }
      },
      {
        id: 'cmd-redo-layout',
        label:
          localeStrings?.redoLayout || '레이아웃 다시 실행 (Redo Layout)',
        category: 'Layout',
        icon: 'Redo2',
        shortcut: 'Alt+Shift+Z',
        action: () => {
          redoLayout();
        }
      },
      {
        id: 'cmd-split-right',
        label:
          localeStrings?.splitRight || '현재 그룹 우측 분할 (Split Right)',
        category: 'Layout',
        icon: 'Columns',
        action: () => quickSplitGroup(activeGroupId, 'horizontal')
      },
      {
        id: 'cmd-split-down',
        label:
          localeStrings?.splitDown || '현재 그룹 하단 분할 (Split Down)',
        category: 'Layout',
        icon: 'Rows',
        action: () => quickSplitGroup(activeGroupId, 'vertical')
      },
      {
        id: 'cmd-focus-group-left',
        label:
          localeStrings?.cmdFocusLeftGroup ||
          '좌측 인접 그룹으로 포커스 이동 (Focus Left Group)',
        category: 'Navigation',
        icon: 'Layout',
        shortcut: 'Alt+←',
        action: () => {
          focusAdjacentGroup?.('left');
        }
      },
      {
        id: 'cmd-focus-group-right',
        label:
          localeStrings?.cmdFocusRightGroup ||
          '우측 인접 그룹으로 포커스 이동 (Focus Right Group)',
        category: 'Navigation',
        icon: 'Layout',
        shortcut: 'Alt+→',
        action: () => {
          focusAdjacentGroup?.('right');
        }
      },
      {
        id: 'cmd-focus-group-up',
        label:
          localeStrings?.cmdFocusUpGroup ||
          '상단 인접 그룹으로 포커스 이동 (Focus Above Group)',
        category: 'Navigation',
        icon: 'Layout',
        shortcut: 'Alt+↑',
        action: () => {
          focusAdjacentGroup?.('up');
        }
      },
      {
        id: 'cmd-focus-group-down',
        label:
          localeStrings?.cmdFocusDownGroup ||
          '하단 인접 그룹으로 포커스 이동 (Focus Below Group)',
        category: 'Navigation',
        icon: 'Layout',
        shortcut: 'Alt+↓',
        action: () => {
          focusAdjacentGroup?.('down');
        }
      },
      {
        id: 'cmd-maximize-group',
        label: maximizedGroupId
          ? localeStrings?.restoreGroupTooltip ||
            '최대화 해제 (Restore Group Size)'
          : localeStrings?.toggleZenMode ||
            '현재 그룹 최대화 / Zen 모드 (Maximize Group)',
        category: 'Layout',
        icon: 'Maximize2',
        shortcut: 'Shift+Esc',
        action: () => toggleMaximizeGroup()
      },
      {
        id: 'cmd-toggle-left',
        label:
          localeStrings?.cmdToggleLeftSidebar ||
          '좌측 사이드바 토글 (Toggle Left Sidebar)',
        category: 'Panel',
        icon: 'PanelLeft',
        shortcut: 'Ctrl+B',
        action: () => toggleEdgeSlot('left-top')
      },
      {
        id: 'cmd-toggle-bottom',
        label:
          localeStrings?.cmdToggleBottomPanel ||
          '하단 패널 토글 (Toggle Bottom Panel)',
        category: 'Panel',
        icon: 'Terminal',
        shortcut: 'Ctrl+J',
        action: () => toggleEdgeSlot('bottom')
      },
      {
        id: 'cmd-toggle-right',
        label:
          localeStrings?.cmdToggleRightSidebar ||
          '우측 사이드바 토글 (Toggle Right Sidebar)',
        category: 'Panel',
        icon: 'PanelRight',
        action: () => toggleEdgeSlot('right-top')
      },
      {
        id: 'cmd-drawer-left-top',
        label:
          localeStrings?.cmdToggleLeftDrawer ||
          '좌측 사이드바 Slide-Over 드로어 모드 전환 (Toggle Left Drawer Mode)',
        category: 'Panel',
        icon: 'Layers',
        action: () => toggleEdgeSlotDrawer('left-top')
      },
      {
        id: 'cmd-drawer-right-top',
        label:
          localeStrings?.cmdToggleRightDrawer ||
          '우측 사이드바 Slide-Over 드로어 모드 전환 (Toggle Right Drawer Mode)',
        category: 'Panel',
        icon: 'Layers',
        action: () => toggleEdgeSlotDrawer('right-top')
      },
      {
        id: 'cmd-drawer-bottom',
        label:
          localeStrings?.cmdToggleBottomDrawer ||
          '하단 패널 Slide-Over 드로어 모드 전환 (Toggle Bottom Drawer Mode)',
        category: 'Panel',
        icon: 'Layers',
        action: () => toggleEdgeSlotDrawer('bottom')
      },
      {
        id: 'cmd-reset-layout',
        label:
          localeStrings?.resetLayout ||
          '기본 레이아웃으로 초기화 (Reset Layout)',
        category: 'Layout',
        icon: 'RotateCcw',
        action: () => resetLayout()
      }
    );

    const themePrefix = localeStrings?.cmdThemePrefix || '테마 변경';
    for (let i = 0; i < themeList.length; i++) {
      const t = themeList[i];
      list.push({
        id: `cmd-theme-${t.id}`,
        label: `${themePrefix}: ${t.label}`,
        category: 'Theme',
        icon: 'Sparkles',
        action: () => setLayoutState(p => ({ ...p, themeId: t.id }))
      });
    }

    if (presets) {
      const presetPrefix = localeStrings?.cmdPresetPrefix || '프리셋 적용';
      for (let i = 0; i < presets.length; i++) {
        const preset = presets[i];
        list.push({
          id: `cmd-preset-${preset.id}`,
          label: `${presetPrefix}: ${preset.label}`,
          category: 'Preset',
          icon: 'Layers',
          action: () => {
            const targetSchema =
              preset.layout ||
              (preset.createLayout ? preset.createLayout() : defaultLayout);
            setLayoutState(p => ({
              ...p,
              maximizedGroupId: null,
              floatingGroups: undefined,
              rootGrid: compileLayoutSchema(targetSchema)
            }));
            showToast(
              `'${preset.label}' ${
                localeStrings?.toastPresetApplied ||
                '레이아웃 프리셋이 적용되었습니다.'
              }`
            );
          }
        });
      }
    }

    if (externalCommands) {
      for (let i = 0; i < externalCommands.length; i++) {
        list.push(externalCommands[i]);
      }
    }
    return list;
  }, [
    viewIds,
    views,
    openViewInDocumentGroup,
    quickSplitGroup,
    activeGroupId,
    maximizedGroupId,
    toggleMaximizeGroup,
    toggleEdgeSlot,
    toggleEdgeSlotDrawer,
    focusAdjacentGroup,
    resetLayout,
    undoLayout,
    redoLayout,
    themeList,
    presets,
    defaultLayout,
    externalCommands,
    localeStrings,
    setLayoutState,
    showToast
  ]);

  const filteredCommands = useMemo(() => {
    const q = commandQuery.trim().toLowerCase();
    if (!q) return allCommands;
    return allCommands.filter(
      c =>
        c.label.toLowerCase().includes(q) ||
        (c.category && c.category.toLowerCase().includes(q))
    );
  }, [allCommands, commandQuery]);

  return {
    allCommands,
    filteredCommands
  };
}
