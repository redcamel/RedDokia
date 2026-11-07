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
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-start justify-center pt-20 px-4"
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--rd-panel-bg, #25262A)',
          borderColor: 'var(--rd-border, #393B40)',
          color: 'var(--rd-text-main, #DFE1E5)'
        }}
        className="ws-themed-popover w-full max-w-lg rounded-xl border shadow-2xl overflow-hidden"
      >
        <div
          style={{
            backgroundColor: 'var(--rd-editor-bg, #1E1F22)',
            borderColor: 'var(--rd-border, #393B40)'
          }}
          className="flex items-center gap-2 px-3.5 py-2.5 border-b"
        >
          <Command className="w-4 h-4 text-[#00CDD7] shrink-0" />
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
            className="flex-1 bg-transparent text-sm focus:outline-none"
          />
          <span
            style={{
              backgroundColor: 'var(--rd-group-header-bg, #2B2D30)',
              color: 'var(--rd-text-muted, #868A91)'
            }}
            className="text-[10px] font-mono px-1.5 py-0.5 rounded"
          >
            ESC
          </span>
        </div>
        <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
          {filteredCommands.length === 0 ? (
            <div className="py-6 text-center text-xs ws-themed-muted">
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
                className={`w-full px-3 py-2 rounded-lg text-left text-xs flex items-center justify-between transition-colors ${
                  idx === selectedIdx
                    ? 'bg-[#3574F0]/25 border border-[#3574F0]/40'
                    : 'hover:bg-[#3574F0]/10 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {cmd.category && (
                    <span
                      style={{
                        backgroundColor: 'var(--rd-group-header-bg, #2B2D30)'
                      }}
                      className="px-1.5 py-0.5 rounded text-[#00CDD7] font-mono text-[10px]"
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
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded border"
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
