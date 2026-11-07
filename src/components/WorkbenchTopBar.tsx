import React from 'react';
import { RotateCcw, Search } from 'lucide-react';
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
  activeTheme: RedDokiaTheme;
  wsTheme: string;
  themeList: RedDokiaTheme[];
  controller: RedDokiaController;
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
  activeTheme,
  wsTheme,
  themeList,
  controller,
  openViewInDocumentGroup,
  quickSplitGroup,
  toggleMaximizeGroup,
  resetLayout,
  onSelectTheme,
  onOpenCommandPalette,
  renderTopBarRight
}: WorkbenchTopBarProps) {
  return (
    <header className="ws-themed-header h-11 px-3 border-b flex items-center justify-between gap-2 shrink-0 z-30">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-md bg-gradient-to-br from-rose-500 to-[#3574F0] flex items-center justify-center text-xs font-black text-white">
          {logoText}
        </div>
        <span className="font-semibold text-sm">{title}</span>

        <nav className="hidden lg:flex items-center gap-0.5 ml-2 text-xs relative">
          {(['View', 'Layout'] as const).map(menuKey => (
            <div key={menuKey} className="relative">
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  setOpenMenu(prev => (prev === menuKey ? null : menuKey));
                }}
                className={`px-2 py-1 rounded transition-colors ${
                  openMenu === menuKey
                    ? 'bg-[#3574F0]/20 text-[#3574F0] font-medium'
                    : 'ws-themed-muted hover:bg-[#3574F0]/15'
                }`}
              >
                {menuKey}
              </button>
              {openMenu === menuKey && (
                <div
                  onClick={e => e.stopPropagation()}
                  className="ws-themed-popover absolute left-0 top-full mt-1 w-56 rounded-lg border shadow-2xl py-1 z-50 text-xs"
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
                          className="w-full px-3 py-1.5 text-left flex items-center justify-between hover:bg-[#3574F0]/20"
                        >
                          <span className="flex items-center gap-2 truncate">
                            <ViewIcon
                              name={v?.icon}
                              className="w-3.5 h-3.5 text-[#3574F0]"
                            />
                            <span className="truncate">{v?.title || vId}</span>
                          </span>
                          {v?.badge && (
                            <span
                              style={{
                                backgroundColor: activeTheme.groupHeaderBg,
                                color: activeTheme.textMuted
                              }}
                              className="text-[10px] font-mono px-1 rounded"
                            >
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
                        onClick={() => {
                          quickSplitGroup(activeGroupId, 'horizontal');
                          setOpenMenu(null);
                        }}
                        className="w-full px-3 py-1.5 text-left hover:bg-[#3574F0]/20"
                      >
                        우측 분할 (Split Right)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          quickSplitGroup(activeGroupId, 'vertical');
                          setOpenMenu(null);
                        }}
                        className="w-full px-3 py-1.5 text-left hover:bg-[#3574F0]/20"
                      >
                        하단 분할 (Split Down)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          toggleMaximizeGroup();
                          setOpenMenu(null);
                        }}
                        className="w-full px-3 py-1.5 text-left flex items-center justify-between hover:bg-[#3574F0]/20"
                      >
                        <span>그룹 최대화 토글 (Zen Mode)</span>
                        <span className="text-[10px] font-mono ws-themed-muted">
                          Shift+Esc
                        </span>
                      </button>
                      <div
                        style={{ borderColor: activeTheme.border }}
                        className="my-1 border-t"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          resetLayout();
                          setOpenMenu(null);
                        }}
                        className="w-full px-3 py-1.5 text-left flex items-center gap-1.5 hover:bg-rose-500/20 text-rose-400"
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

      <div className="flex items-center gap-1.5">
        {renderTopBarRight && renderTopBarRight({ controller })}

        <button
          type="button"
          onClick={onOpenCommandPalette}
          style={{
            backgroundColor: activeTheme.editorBg,
            borderColor: activeTheme.border,
            color: activeTheme.textMuted
          }}
          className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md border text-xs hover:border-[#3574F0]/60 transition-colors"
          title="Command Palette (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5 text-[#3574F0]" />
          <span>명령어 검색...</span>
          <kbd
            style={{
              backgroundColor: activeTheme.groupHeaderBg,
              color: activeTheme.textMuted
            }}
            className="px-1 py-0.2 rounded text-[10px] font-mono"
          >
            Ctrl+K
          </kbd>
        </button>

        <div
          style={{
            backgroundColor: activeTheme.editorBg,
            borderColor: activeTheme.border
          }}
          className="hidden md:flex items-center p-0.5 rounded-md border text-xs"
        >
          {themeList.map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectTheme(t.id)}
              style={
                wsTheme === t.id
                  ? {
                      background: 'linear-gradient(135deg, #00CDD7 0%, #3574F0 100%)',
                      color: '#FFFFFF'
                    }
                  : { color: activeTheme.textMuted }
              }
              className="px-2 py-0.5 rounded font-medium"
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={resetLayout}
          style={{
            backgroundColor: activeTheme.editorBg,
            borderColor: activeTheme.border
          }}
          className="p-1.5 rounded-md border text-[#868A91] hover:text-[#DFE1E5] hover:bg-[#393B40]/60"
          title="기본 레이아웃으로 초기화"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
