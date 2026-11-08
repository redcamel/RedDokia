import React from 'react';
import { Redo2, RotateCcw, Search, Undo2 } from 'lucide-react';
import type {
  LayoutOrientation,
  RedDokiaController,
  RedDokiaTheme,
  RedDokiaViewSpec
} from '../types';
import { ViewIcon } from './ViewIcon';

export interface WorkbenchTopBarProps {
  title: string;
  logoText: string;
  openMenu: string | null;
  setOpenMenu: React.Dispatch<React.SetStateAction<string | null>>;
  viewIds: string[];
  views: Record<string, RedDokiaViewSpec>;
  activeGroupId: string;
  wsTheme: string;
  themeList: RedDokiaTheme[];
  controller: RedDokiaController;
  canUndoLayout: boolean;
  canRedoLayout: boolean;
  undoLayout: () => boolean;
  redoLayout: () => boolean;
  openViewInDocumentGroup: (viewId: string) => void;
  quickSplitGroup: (groupId: string, direction: LayoutOrientation) => void;
  toggleMaximizeGroup: (groupId?: string) => void;
  resetLayout: () => void;
  onSelectTheme: (themeId: string) => void;
  onOpenCommandPalette: () => void;
  renderTopBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode;
}

export function WorkbenchTopBar({
  title,
  logoText,
  openMenu,
  setOpenMenu,
  viewIds,
  views,
  activeGroupId,
  wsTheme,
  themeList,
  controller,
  canUndoLayout,
  canRedoLayout,
  undoLayout,
  redoLayout,
  openViewInDocumentGroup,
  quickSplitGroup,
  toggleMaximizeGroup,
  resetLayout,
  onSelectTheme,
  onOpenCommandPalette,
  renderTopBarRight
}: WorkbenchTopBarProps) {
  return (
    <header className="ws-themed-header h-10 px-3 border-b flex items-center justify-between gap-2 shrink-0 z-30 select-none">
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-6 h-6 rounded-[6px] bg-gradient-to-br from-rose-500 to-[var(--rd-accent)] flex items-center justify-center text-[11px] font-black text-white shadow-sm shrink-0">
          {logoText}
        </div>
        <span className="font-semibold text-[13px] tracking-tight truncate">
          {title}
        </span>

        <nav className="hidden lg:flex items-center gap-0.5 ml-1.5 text-[12.5px] relative">
          {(['View', 'Layout'] as const).map(menuKey => (
            <div key={menuKey} className="relative">
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  setOpenMenu(prev => (prev === menuKey ? null : menuKey));
                }}
                className={`h-7 px-2.5 rounded-[6px] flex items-center transition-colors ${
                  openMenu === menuKey
                    ? 'bg-[var(--rd-accent)]/15 text-[var(--rd-accent)] font-medium'
                    : 'ws-themed-muted hover:text-[var(--rd-text-main)] hover:bg-[var(--rd-border)]/40'
                }`}
              >
                {menuKey}
              </button>
              {openMenu === menuKey && (
                <div
                  onClick={e => e.stopPropagation()}
                  className="ws-themed-popover absolute left-0 top-full mt-1.5 min-w-[228px] rounded-xl border shadow-2xl p-1.5 z-50 text-[12.5px]"
                >
                  {menuKey === 'View' &&
                    viewIds.map(vId => {
                      const v = views[vId];
                      return (
                        <button
                          key={vId}
                          type="button"
                          onClick={() => {
                            openViewInDocumentGroup(vId);
                            setOpenMenu(null);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-[6px] text-left flex items-center justify-between gap-2 hover:bg-[var(--rd-accent)]/15 transition-colors"
                        >
                          <span className="flex items-center gap-2 truncate">
                            <ViewIcon
                              name={v?.icon}
                              className="w-3.5 h-3.5 text-[var(--rd-accent)] shrink-0"
                            />
                            <span className="truncate">{v?.title || vId}</span>
                          </span>
                          {v?.badge && (
                            <span className="rd-tab-badge px-1.5 py-0.5 rounded-[4px] text-[10px] font-mono shrink-0">
                              {v.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  {menuKey === 'Layout' && (
                    <>
                      <button
                        type="button"
                        disabled={!canUndoLayout}
                        onClick={() => {
                          undoLayout();
                          setOpenMenu(null);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-[6px] text-left flex items-center justify-between gap-3 hover:bg-[var(--rd-accent)]/15 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Undo2 className="w-3.5 h-3.5 text-[var(--rd-accent)]" />
                          <span>레이아웃 실행 취소 (Undo)</span>
                        </span>
                        <kbd className="px-1.5 py-0.5 rounded-[4px] bg-[var(--rd-group-header-bg)] ws-themed-muted text-[10px] font-mono">
                          Alt+Z
                        </kbd>
                      </button>
                      <button
                        type="button"
                        disabled={!canRedoLayout}
                        onClick={() => {
                          redoLayout();
                          setOpenMenu(null);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-[6px] text-left flex items-center justify-between gap-3 hover:bg-[var(--rd-accent)]/15 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Redo2 className="w-3.5 h-3.5 text-[var(--rd-accent)]" />
                          <span>레이아웃 다시 실행 (Redo)</span>
                        </span>
                        <kbd className="px-1.5 py-0.5 rounded-[4px] bg-[var(--rd-group-header-bg)] ws-themed-muted text-[10px] font-mono">
                          Alt+Shift+Z
                        </kbd>
                      </button>
                      <div className="my-1 mx-1 border-t border-[var(--rd-border)]" />
                      <button
                        type="button"
                        onClick={() => {
                          quickSplitGroup(activeGroupId, 'horizontal');
                          setOpenMenu(null);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-[6px] text-left hover:bg-[var(--rd-accent)]/15 transition-colors"
                      >
                        우측 분할 (Split Right)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          quickSplitGroup(activeGroupId, 'vertical');
                          setOpenMenu(null);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-[6px] text-left hover:bg-[var(--rd-accent)]/15 transition-colors"
                      >
                        하단 분할 (Split Down)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          toggleMaximizeGroup();
                          setOpenMenu(null);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-[6px] text-left flex items-center justify-between gap-3 hover:bg-[var(--rd-accent)]/15 transition-colors"
                      >
                        <span>그룹 최대화 토글 (Zen Mode)</span>
                        <kbd className="px-1.5 py-0.5 rounded-[4px] bg-[var(--rd-group-header-bg)] ws-themed-muted text-[10px] font-mono">
                          Shift+Esc
                        </kbd>
                      </button>
                      <div className="my-1 mx-1 border-t border-[var(--rd-border)]" />
                      <button
                        type="button"
                        onClick={() => {
                          resetLayout();
                          setOpenMenu(null);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-[6px] text-left flex items-center gap-2 hover:bg-rose-500/15 text-rose-400 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>기본 레이아웃 초기화</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {renderTopBarRight && renderTopBarRight({ controller })}

        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="hidden sm:flex items-center justify-between gap-3 h-7 w-48 lg:w-60 px-2.5 rounded-[6px] border border-[var(--rd-border)] bg-[var(--rd-editor-bg)] ws-themed-muted text-[12px] hover:border-[var(--rd-accent)]/60 hover:text-[var(--rd-text-main)] transition-colors"
          title="Command Palette (Ctrl+K)"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="w-3.5 h-3.5 text-[var(--rd-accent)] shrink-0" />
            <span className="truncate">명령어 검색...</span>
          </span>
          <kbd className="px-1.5 py-0.5 rounded-[4px] bg-[var(--rd-group-header-bg)] ws-themed-muted text-[10px] font-mono leading-none shrink-0">
            Ctrl+K
          </kbd>
        </button>

        <div className="hidden md:flex items-center h-7 p-0.5 rounded-[7px] border border-[var(--rd-border)] bg-[var(--rd-editor-bg)] text-[11.5px]">
          {themeList.map(t => {
            const isSelected = wsTheme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTheme(t.id)}
                className={`h-full px-2.5 rounded-[5px] font-medium transition-all ${
                  isSelected
                    ? 'bg-[var(--rd-accent)] text-white shadow-sm'
                    : 'ws-themed-muted hover:text-[var(--rd-text-main)]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-0.5">
          <button
            type="button"
            disabled={!canUndoLayout}
            onClick={undoLayout}
            className="w-7 h-7 rounded-[6px] border border-[var(--rd-border)] bg-[var(--rd-editor-bg)] flex items-center justify-center ws-themed-muted hover:text-[var(--rd-text-main)] hover:bg-[var(--rd-border)]/50 disabled:opacity-35 disabled:hover:bg-[var(--rd-editor-bg)] transition-colors"
            title="레이아웃 실행 취소 (Alt+Z)"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={!canRedoLayout}
            onClick={redoLayout}
            className="w-7 h-7 rounded-[6px] border border-[var(--rd-border)] bg-[var(--rd-editor-bg)] flex items-center justify-center ws-themed-muted hover:text-[var(--rd-text-main)] hover:bg-[var(--rd-border)]/50 disabled:opacity-35 disabled:hover:bg-[var(--rd-editor-bg)] transition-colors"
            title="레이아웃 다시 실행 (Alt+Shift+Z)"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={resetLayout}
          className="w-7 h-7 rounded-[6px] border border-[var(--rd-border)] bg-[var(--rd-editor-bg)] flex items-center justify-center ws-themed-muted hover:text-[var(--rd-text-main)] hover:bg-[var(--rd-border)]/50 transition-colors"
          title="기본 레이아웃으로 초기화"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
