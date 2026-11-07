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
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[1px] flex items-start justify-center pt-20 px-4"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full max-w-lg rounded-xl bg-[#25262A] border border-[#393B40] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2 px-3.5 py-2.5 border-b border-[#393B40] bg-[#1E1F22]">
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
            className="flex-1 bg-transparent text-sm text-[#DFE1E5] focus:outline-none"
          />
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#393B40] text-[#868A91]">
            ESC
          </span>
        </div>
        <div className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
          {filteredCommands.length === 0 ? (
            <div className="py-6 text-center text-xs text-[#868A91]">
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
                    ? 'bg-[#3574F0]/25 text-white border border-[#3574F0]/40'
                    : 'text-[#DFE1E5] hover:bg-[#393B40]/50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {cmd.category && (
                    <span className="px-1.5 py-0.5 rounded bg-[#393B40] text-[#00CDD7] font-mono text-[10px]">
                      {cmd.category}
                    </span>
                  )}
                  <span className="truncate font-medium">{cmd.label}</span>
                </div>
                {cmd.shortcut && (
                  <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#1E1F22] text-[#868A91] border border-[#393B40]">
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
