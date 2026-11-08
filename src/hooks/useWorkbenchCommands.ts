import { useMemo } from 'react';
import type {
  EdgeSlot,
  LayoutOrientation,
  RedDokiaCommandItem,
  RedDokiaLayoutPreset,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState,
  RedDokiaTheme,
  RedDokiaViewSpec
} from '../types';
import { compileLayoutSchema } from '../core/treeOps';

export interface UseWorkbenchCommandsParams {
  viewIds: string[];
  views: Record<string, RedDokiaViewSpec>;
  activeGroupId: string;
  maximizedGroupId: string | null;
  themeList: RedDokiaTheme[];
  presets?: RedDokiaLayoutPreset[];
  defaultLayout: RedDokiaLayoutSchema;
  externalCommands?: RedDokiaCommandItem[];
  commandQuery: string;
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
 * SPEC 31: 커맨드 팔레트(`Ctrl+K`) 명령어 목록 생성 및 검색어 필터링 전담 훅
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
    for (let i = 0; i < viewIds.length; i++) {
      const vId = viewIds[i];
      const v = views[vId];
      list.push({
        id: `open-view-${vId}`,
        label: `뷰 열기: ${v?.title || vId}`,
        category: 'View',
        icon: v?.icon,
        action: () => openViewInDocumentGroup(vId)
      });
    }
    list.push(
      {
        id: 'cmd-undo-layout',
        label: '레이아웃 실행 취소 (Undo Layout)',
        category: 'Layout',
        shortcut: 'Alt+Z',
        action: () => {
          undoLayout();
        }
      },
      {
        id: 'cmd-redo-layout',
        label: '레이아웃 다시 실행 (Redo Layout)',
        category: 'Layout',
        shortcut: 'Alt+Shift+Z',
        action: () => {
          redoLayout();
        }
      },
      {
        id: 'cmd-split-right',
        label: '현재 그룹 우측 분할 (Split Right)',
        category: 'Layout',
        action: () => quickSplitGroup(activeGroupId, 'horizontal')
      },
      {
        id: 'cmd-split-down',
        label: '현재 그룹 하단 분할 (Split Down)',
        category: 'Layout',
        action: () => quickSplitGroup(activeGroupId, 'vertical')
      },
      {
        id: 'cmd-focus-group-left',
        label: '좌측 인접 그룹으로 포커스 이동 (Focus Left Group)',
        category: 'Navigation',
        shortcut: 'Alt+←',
        action: () => {
          focusAdjacentGroup?.('left');
        }
      },
      {
        id: 'cmd-focus-group-right',
        label: '우측 인접 그룹으로 포커스 이동 (Focus Right Group)',
        category: 'Navigation',
        shortcut: 'Alt+→',
        action: () => {
          focusAdjacentGroup?.('right');
        }
      },
      {
        id: 'cmd-focus-group-up',
        label: '상단 인접 그룹으로 포커스 이동 (Focus Above Group)',
        category: 'Navigation',
        shortcut: 'Alt+↑',
        action: () => {
          focusAdjacentGroup?.('up');
        }
      },
      {
        id: 'cmd-focus-group-down',
        label: '하단 인접 그룹으로 포커스 이동 (Focus Below Group)',
        category: 'Navigation',
        shortcut: 'Alt+↓',
        action: () => {
          focusAdjacentGroup?.('down');
        }
      },
      {
        id: 'cmd-maximize-group',
        label: maximizedGroupId
          ? '최대화 해제 (Restore Group Size)'
          : '현재 그룹 최대화 / Zen 모드 (Maximize Group)',
        category: 'Layout',
        shortcut: 'Shift+Esc',
        action: () => toggleMaximizeGroup()
      },
      {
        id: 'cmd-toggle-left',
        label: '좌측 사이드바 토글 (Toggle Left Sidebar)',
        category: 'Panel',
        shortcut: 'Ctrl+B',
        action: () => toggleEdgeSlot('left-top')
      },
      {
        id: 'cmd-toggle-bottom',
        label: '하단 패널 토글 (Toggle Bottom Panel)',
        category: 'Panel',
        shortcut: 'Ctrl+J',
        action: () => toggleEdgeSlot('bottom')
      },
      {
        id: 'cmd-toggle-right',
        label: '우측 사이드바 토글 (Toggle Right Sidebar)',
        category: 'Panel',
        action: () => toggleEdgeSlot('right-top')
      },
      {
        id: 'cmd-drawer-left-top',
        label: '좌측 사이드바 Slide-Over 드로어 모드 전환 (Toggle Left Drawer Mode)',
        category: 'Panel',
        action: () => toggleEdgeSlotDrawer('left-top')
      },
      {
        id: 'cmd-drawer-right-top',
        label: '우측 사이드바 Slide-Over 드로어 모드 전환 (Toggle Right Drawer Mode)',
        category: 'Panel',
        action: () => toggleEdgeSlotDrawer('right-top')
      },
      {
        id: 'cmd-drawer-bottom',
        label: '하단 패널 Slide-Over 드로어 모드 전환 (Toggle Bottom Drawer Mode)',
        category: 'Panel',
        action: () => toggleEdgeSlotDrawer('bottom')
      },
      {
        id: 'cmd-reset-layout',
        label: '기본 레이아웃으로 초기화 (Reset Layout)',
        category: 'Layout',
        action: () => resetLayout()
      }
    );

    for (let i = 0; i < themeList.length; i++) {
      const t = themeList[i];
      list.push({
        id: `cmd-theme-${t.id}`,
        label: `테마 변경: ${t.label}`,
        category: 'Theme',
        action: () => setLayoutState(p => ({ ...p, wsTheme: t.id }))
      });
    }

    if (presets) {
      for (let i = 0; i < presets.length; i++) {
        const preset = presets[i];
        list.push({
          id: `cmd-preset-${preset.id}`,
          label: `프리셋 적용: ${preset.label}`,
          category: 'Preset',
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
            showToast(`'${preset.label}' 레이아웃 프리셋이 적용되었습니다.`);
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
