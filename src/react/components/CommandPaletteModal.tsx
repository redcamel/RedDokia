import React, { useEffect, useRef } from 'react';
import { Command, X } from 'lucide-react';
import type { RedDokiaCommandItem, RedDokiaLocaleStrings } from '../../core/types';
import { ViewIcon } from './ViewIcon';

/**
 * Props for the {@link CommandPaletteModal} component.
 * @ko {@link CommandPaletteModal} 컴포넌트에 전달되는 속성 인터페이스입니다.
 */
export interface CommandPaletteModalProps {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  selectedIdx: number;
  setSelectedIdx: React.Dispatch<React.SetStateAction<number>>;
  filteredCommands: RedDokiaCommandItem[];
  localeStrings?: RedDokiaLocaleStrings;
  onClose: () => void;
}

/**
 * Modal command palette dialog (`Ctrl+K` / `Cmd+K`) for quick search and execution of views, layout splits, themes, presets, and custom commands.
 * @ko 뷰 열기, 레이아웃 분할, 테마·프리셋 전환 및 커스텀 명령어를 빠르게 검색하고 실행하는 모달 커맨드 팔레트(`Ctrl+K` / `Cmd+K`) 컴포넌트입니다.
 *
 * @param props - Search query state, active selection index, filtered command items, and close callback.
 * @ko @param props - 검색 쿼리 상태, 선택 인덱스, 필터링된 명령어 목록 및 닫기 콜백 속성입니다.
 * @returns Rendered command palette modal dialog.
 * @ko @returns 렌더링된 커맨드 팔레트 모달 다이얼로그 엘리먼트를 반환합니다.
 */
export function CommandPaletteModal({
  query,
  setQuery,
  selectedIdx,
  setSelectedIdx,
  filteredCommands,
  localeStrings,
  onClose
}: CommandPaletteModalProps) {
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return;
    const selectedEl = listEl.querySelector(
      '[data-palette-selected="true"]'
    ) as HTMLElement | null;
    selectedEl?.scrollIntoView?.({ block: 'nearest' });
  }, [selectedIdx]);

  return (
    <div
      onClick={onClose}
      className="rd-modal-backdrop"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        onClick={e => e.stopPropagation()}
        className="rd-palette"
      >
        <div className="rd-palette__header">
          <Command className="rd-icon-md rd-icon-teal" />
          <input
            autoFocus
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            onKeyDown={e => {
              if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                onClose();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIdx(i =>
                  filteredCommands.length > 0
                    ? (i + 1) % filteredCommands.length
                    : 0
                );
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIdx(i =>
                  filteredCommands.length > 0
                    ? (i - 1 + filteredCommands.length) % filteredCommands.length
                    : 0
                );
              } else if (e.key === 'Enter' && filteredCommands[selectedIdx]) {
                e.preventDefault();
                filteredCommands[selectedIdx].action();
                onClose();
              }
            }}
            placeholder={
              localeStrings?.palettePlaceholder ||
              '명령어, 뷰 이름, 테마 검색... (Enter 실행, Esc 닫기)'
            }
            className="rd-palette__input"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedIdx(0);
              }}
              title={localeStrings?.paletteClearTooltip || '검색어 지우기'}
              className="rd-palette__clear-btn"
            >
              <X className="rd-icon-xs" />
            </button>
          )}
          <kbd className="rd-kbd">ESC</kbd>
        </div>
        <div ref={listRef} role="listbox" className="rd-palette__list">
          {filteredCommands.length === 0 ? (
            <div className="rd-palette__empty">
              {localeStrings?.paletteEmpty || '일치하는 명령어가 없습니다.'}
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => (
              <button
                key={cmd.id}
                type="button"
                role="option"
                aria-selected={idx === selectedIdx}
                data-palette-selected={idx === selectedIdx ? 'true' : undefined}
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => {
                  cmd.action();
                  onClose();
                }}
                className={`rd-palette__item ${
                  idx === selectedIdx ? 'rd-palette__item--selected' : ''
                }`}
              >
                <div className="rd-palette__item-left">
                  <ViewIcon
                    name={
                      cmd.icon ||
                      (cmd.category === 'Theme'
                        ? 'Sparkles'
                        : cmd.category === 'Panel'
                          ? 'PanelLeft'
                          : cmd.category === 'Preset'
                            ? 'Layers'
                            : 'Layout')
                    }
                    className="rd-icon-sm rd-icon-teal rd-palette__item-icon"
                  />
                  {cmd.category && (
                    <span className="rd-palette__category">
                      {cmd.category}
                    </span>
                  )}
                  <span className="rd-palette__label">{cmd.label}</span>
                </div>
                {cmd.shortcut && (
                  <kbd className="rd-kbd rd-kbd--bordered">
                    {cmd.shortcut}
                  </kbd>
                )}
              </button>
            ))
          )}
        </div>
        <div className="rd-palette__footer">
          <span>
            {localeStrings?.paletteFooterHint ||
              '↑↓ 이동 · Enter 실행 · Esc 닫기'}
          </span>
          <span className="rd-palette__count">{filteredCommands.length}</span>
        </div>
      </div>
    </div>
  );
}
