import React, { useEffect, useRef } from 'react';
import { Command, X } from 'lucide-react';
import type { RedDokiaCommandItem, RedDokiaLocaleStrings } from '../types';
import { ViewIcon } from './ViewIcon';

export interface CommandPaletteModalProps {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  selectedIdx: number;
  setSelectedIdx: React.Dispatch<React.SetStateAction<number>>;
  filteredCommands: RedDokiaCommandItem[];
  localeStrings?: RedDokiaLocaleStrings;
  onClose: () => void;
}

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
        className="ws-themed-popover rd-palette"
      >
        <div className="ws-themed-editor rd-palette__header">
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
              className="rd-palette__clear-btn ws-themed-muted"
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
                        ? 'sparkles'
                        : cmd.category === 'Panel'
                          ? 'panel-left'
                          : cmd.category === 'Preset'
                            ? 'layers'
                            : 'layout')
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
        <div className="rd-palette__footer ws-themed-muted">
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
