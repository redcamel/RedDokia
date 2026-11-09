import React from 'react';
import {
  Check,
  ChevronDown,
  Columns,
  Maximize2,
  Palette,
  Redo2,
  RotateCcw,
  Rows,
  Search,
  Undo2
} from 'lucide-react';
import type {
  LayoutOrientation,
  RedDokiaController,
  RedDokiaLocaleStrings,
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
  openViewMap?: Record<string, unknown>;
  activeGroupId: string;
  isActiveGroupLocked?: boolean;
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
  localeStrings?: RedDokiaLocaleStrings;
  renderTopBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode;
}

export function WorkbenchTopBar({
  title,
  logoText,
  openMenu,
  setOpenMenu,
  viewIds,
  views,
  openViewMap,
  activeGroupId,
  isActiveGroupLocked = false,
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
  localeStrings,
  renderTopBarRight
}: WorkbenchTopBarProps) {
  const handleDropdownKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      setOpenMenu(null);
      return;
    }
    const container = e.currentTarget;
    const items = Array.from(
      container.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')
    );
    if (items.length === 0) return;
    const curIdx = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      e.stopPropagation();
      const next = curIdx >= 0 ? (curIdx + 1) % items.length : 0;
      items[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      const next =
        curIdx >= 0
          ? (curIdx - 1 + items.length) % items.length
          : items.length - 1;
      items[next]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      e.stopPropagation();
      items[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      e.stopPropagation();
      items[items.length - 1]?.focus();
    }
  };

  return (
    <header className="ws-themed-header rd-topbar">
      <div className="rd-topbar__left">
        <div className="rd-topbar__logo">
          {logoText}
        </div>
        <span className="rd-topbar__title">
          {title}
        </span>

        <nav className="rd-topbar__nav">
          {(['View', 'Layout'] as const).map(menuKey => (
            <div
              key={menuKey}
              onKeyDown={openMenu === menuKey ? handleDropdownKeyDown : undefined}
              className="rd-topbar__menu-wrap"
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={openMenu === menuKey}
                onClick={e => {
                  e.stopPropagation();
                  setOpenMenu(prev => (prev === menuKey ? null : menuKey));
                }}
                onKeyDown={e => {
                  if (e.key === 'ArrowDown' && openMenu !== menuKey) {
                    e.preventDefault();
                    setOpenMenu(menuKey);
                  }
                }}
                className={`rd-topbar__menu-btn ${
                  openMenu === menuKey
                    ? 'rd-topbar__menu-btn--open'
                    : 'ws-themed-muted'
                }`}
              >
                <span>
                  {menuKey === 'View'
                    ? localeStrings?.menuView || 'View'
                    : localeStrings?.menuLayout || 'Layout'}
                </span>
                <ChevronDown className="rd-icon-xs" />
              </button>
              {openMenu === menuKey && (
                <div
                  role="menu"
                  onClick={e => e.stopPropagation()}
                  className="ws-themed-popover rd-topbar__dropdown"
                >
                  {menuKey === 'View' &&
                    viewIds.map(vId => {
                      const v = views[vId];
                      const isViewOpen = Boolean(openViewMap?.[vId]);
                      return (
                        <button
                          key={vId}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            openViewInDocumentGroup(vId);
                            setOpenMenu(null);
                          }}
                          className="rd-topbar__dropdown-item"
                        >
                          <span className="rd-topbar__dropdown-label">
                            <ViewIcon
                              name={v?.icon}
                              className="rd-icon-sm rd-icon-accent"
                            />
                            <span className="rd-truncate">{v?.title || vId}</span>
                          </span>
                          <span className="rd-topbar__dropdown-right">
                            {v?.badge !== undefined && v.badge !== '' && (
                              <span className="rd-tab-badge">
                                {v.badge}
                              </span>
                            )}
                            {isViewOpen && (
                              <Check className="rd-icon-xs rd-icon-teal" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  {menuKey === 'Layout' && (
                    <>
                      <button
                        type="button"
                        role="menuitem"
                        disabled={!canUndoLayout}
                        onClick={() => {
                          undoLayout();
                          setOpenMenu(null);
                        }}
                        className="rd-topbar__dropdown-item"
                      >
                        <span className="rd-topbar__dropdown-label">
                          <Undo2 className="rd-icon-sm rd-icon-accent" />
                          <span>
                            {localeStrings?.undoLayout ||
                              '레이아웃 실행 취소 (Undo)'}
                          </span>
                        </span>
                        <kbd className="rd-kbd">Alt+Z</kbd>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        disabled={!canRedoLayout}
                        onClick={() => {
                          redoLayout();
                          setOpenMenu(null);
                        }}
                        className="rd-topbar__dropdown-item"
                      >
                        <span className="rd-topbar__dropdown-label">
                          <Redo2 className="rd-icon-sm rd-icon-accent" />
                          <span>
                            {localeStrings?.redoLayout ||
                              '레이아웃 다시 실행 (Redo)'}
                          </span>
                        </span>
                        <kbd className="rd-kbd">Alt+Shift+Z</kbd>
                      </button>
                      <div className="rd-divider-h" />
                      <button
                        type="button"
                        role="menuitem"
                        disabled={isActiveGroupLocked}
                        onClick={() => {
                          quickSplitGroup(activeGroupId, 'horizontal');
                          setOpenMenu(null);
                        }}
                        className="rd-topbar__dropdown-item"
                      >
                        <span className="rd-topbar__dropdown-label">
                          <Columns className="rd-icon-sm rd-icon-accent" />
                          <span>
                            {localeStrings?.splitRight || '우측 분할 (Split Right)'}
                          </span>
                        </span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        disabled={isActiveGroupLocked}
                        onClick={() => {
                          quickSplitGroup(activeGroupId, 'vertical');
                          setOpenMenu(null);
                        }}
                        className="rd-topbar__dropdown-item"
                      >
                        <span className="rd-topbar__dropdown-label">
                          <Rows className="rd-icon-sm rd-icon-accent" />
                          <span>
                            {localeStrings?.splitDown || '하단 분할 (Split Down)'}
                          </span>
                        </span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          toggleMaximizeGroup();
                          setOpenMenu(null);
                        }}
                        className="rd-topbar__dropdown-item"
                      >
                        <span className="rd-topbar__dropdown-label">
                          <Maximize2 className="rd-icon-sm rd-icon-accent" />
                          <span>
                            {localeStrings?.toggleZenMode ||
                              '그룹 최대화 토글 (Zen Mode)'}
                          </span>
                        </span>
                        <kbd className="rd-kbd">Shift+Esc</kbd>
                      </button>
                      <div className="rd-divider-h" />
                      {themeList.map(t => {
                        const isSelected = wsTheme === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              onSelectTheme(t.id);
                              setOpenMenu(null);
                            }}
                            className="rd-topbar__dropdown-item"
                          >
                            <span className="rd-topbar__dropdown-label">
                              <Palette className="rd-icon-sm rd-icon-teal" />
                              <span>{t.label}</span>
                            </span>
                            {isSelected && (
                              <Check className="rd-icon-xs rd-icon-teal" />
                            )}
                          </button>
                        );
                      })}
                      <div className="rd-divider-h" />
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          resetLayout();
                          setOpenMenu(null);
                        }}
                        className="rd-topbar__dropdown-item rd-topbar__dropdown-item--danger"
                      >
                        <span className="rd-topbar__dropdown-label">
                          <RotateCcw className="rd-icon-sm" />
                          <span>
                            {localeStrings?.resetLayout || '기본 레이아웃 초기화'}
                          </span>
                        </span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>

      <div className="rd-topbar__right">
        {renderTopBarRight && renderTopBarRight({ controller })}

        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="rd-topbar__search-icon-btn ws-themed-muted"
          title="Command Palette (Ctrl+K)"
        >
          <Search className="rd-icon-sm rd-icon-accent" />
        </button>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="rd-topbar__search-btn ws-themed-muted"
          title="Command Palette (Ctrl+K)"
        >
          <span className="rd-topbar__dropdown-label">
            <Search className="rd-icon-sm rd-icon-accent" />
            <span className="rd-truncate">
              {localeStrings?.searchCommandPlaceholder || '명령어 검색...'}
            </span>
          </span>
          <kbd className="rd-kbd">Ctrl+K</kbd>
        </button>

        <div className="rd-topbar__theme-switcher">
          {themeList.map(t => {
            const isSelected = wsTheme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTheme(t.id)}
                className={`rd-topbar__theme-btn ${
                  isSelected ? 'rd-topbar__theme-btn--active' : 'ws-themed-muted'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="rd-topbar__history-group">
          <button
            type="button"
            disabled={!canUndoLayout}
            onClick={undoLayout}
            className="rd-topbar__icon-btn ws-themed-muted"
            title={localeStrings?.undoTooltip || '레이아웃 실행 취소 (Alt+Z)'}
          >
            <Undo2 className="rd-icon-sm" />
          </button>
          <button
            type="button"
            disabled={!canRedoLayout}
            onClick={redoLayout}
            className="rd-topbar__icon-btn ws-themed-muted"
            title={
              localeStrings?.redoTooltip || '레이아웃 다시 실행 (Alt+Shift+Z)'
            }
          >
            <Redo2 className="rd-icon-sm" />
          </button>
        </div>

        <button
          type="button"
          onClick={resetLayout}
          className="rd-topbar__icon-btn ws-themed-muted"
          title={localeStrings?.resetLayoutTooltip || '기본 레이아웃으로 초기화'}
        >
          <RotateCcw className="rd-icon-sm" />
        </button>
      </div>
    </header>
  );
}
