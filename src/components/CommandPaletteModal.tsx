import React from 'react';
import { Command } from 'lucide-react';
import type { RedDokiaCommandItem } from '../types';

export interface CommandPaletteModalProps {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  selectedIdx: number;
  setSelectedIdx: React.Dispatch<React.SetStateAction<number>>;
  filteredCommands: RedDokiaCommandItem[];
  onClose: () => void;
}

export function CommandPaletteModal({
  query,
  setQuery,
  selectedIdx,
  setSelectedIdx,
  filteredCommands,
  onClose
}: CommandPaletteModalProps) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-start justify-center pt-20 px-4 select-none"
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--rd-panel-bg, #25262A)',
          borderColor: 'var(--rd-border, #393B40)',
          color: 'var(--rd-text-main, #DFE1E5)'
        }}
        className="ws-themed-popover w-full max-w-[540px] rounded-xl border shadow-2xl overflow-hidden"
      >
        <div
          style={{
            backgroundColor: 'var(--rd-editor-bg, #1E1F22)',
            borderColor: 'var(--rd-border, #393B40)'
          }}
          className="h-12 flex items-center gap-3 px-4 border-b"
        >
          <Command className="w-4 h-4 text-[var(--rd-accent-teal)] shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            onKeyDown={e => {
              if (e.key === 'ArrowDown') {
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
            placeholder="명령어, 뷰 이름, 테마 검색... (Enter 실행, Esc 닫기)"
            style={{ color: 'var(--rd-text-main, #DFE1E5)' }}
            className="flex-1 bg-transparent text-[13.5px] focus:outline-none"
          />
          <kbd
            style={{
              backgroundColor: 'var(--rd-group-header-bg, #2B2D30)',
              color: 'var(--rd-text-muted, #868A91)'
            }}
            className="text-[10px] font-mono px-1.5 py-0.5 rounded-[4px]"
          >
            ESC
          </kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-1.5 space-y-0.5">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-[12.5px] ws-themed-muted">
              일치하는 명령어가 없습니다.
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => (
              <button
                key={cmd.id}
                type="button"
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => {
                  cmd.action();
                  onClose();
                }}
                className={`w-full px-3 py-2 rounded-[8px] text-left text-[12.5px] flex items-center justify-between gap-3 transition-colors ${
                  idx === selectedIdx
                    ? 'bg-[var(--rd-accent)]/20 text-[var(--rd-text-main)]'
                    : 'hover:bg-[var(--rd-accent)]/10'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {cmd.category && (
                    <span
                      style={{
                        backgroundColor: 'var(--rd-group-header-bg, #2B2D30)'
                      }}
                      className="px-1.5 py-0.5 rounded-[4px] text-[var(--rd-accent-teal)] font-mono text-[10px] shrink-0"
                    >
                      {cmd.category}
                    </span>
                  )}
                  <span className="truncate font-medium">{cmd.label}</span>
                </div>
                {cmd.shortcut && (
                  <kbd
                    style={{
                      backgroundColor: 'var(--rd-editor-bg, #1E1F22)',
                      borderColor: 'var(--rd-border, #393B40)',
                      color: 'var(--rd-text-muted, #868A91)'
                    }}
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded-[4px] border shrink-0"
                  >
                    {cmd.shortcut}
                  </kbd>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
