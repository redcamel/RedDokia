import React from 'react';
import {
  FileCode2,
  Pin,
  RotateCcw,
  RotateCw,
  Sparkles
} from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export interface RepoFileItem {
  id: string;
  name: string;
  gitStatus: 'M' | 'U' | 'A';
  snippet: string;
}

export const REPO_FILES: RepoFileItem[] = [
  {
    id: 'file-index-ts',
    name: 'RedDokiaEngine.ts',
    gitStatus: 'M',
    snippet: `export class RedDokiaEngine {\n  // F2 또는 탭 더블클릭으로 파일명을 인라인 변경해 보세요!\n  public solveGeometry(width: number, height: number): void {\n    // 120fps Zero-Allocation Geometry Solver\n  }\n}`
  },
  {
    id: 'file-compass-tsx',
    name: 'DockCompassOverlay.tsx',
    gitStatus: 'A',
    snippet: `export function DockCompassOverlay() {\n  // Visual 5-Zone Dock Compass HUD & Dedicated Tab Insertion Pin\n  return <div className="rd-compass-hud" />;\n}`
  },
  {
    id: 'file-drawer-ts',
    name: 'SlideOverDrawer.ts',
    gitStatus: 'M',
    snippet: `export function isSlideOverDrawer(slot: string): boolean {\n  // CenterStage 0px 리사이즈 불변성을 보장하는 오버레이 드로어\n  return true;\n}`
  },
  {
    id: 'file-history-ts',
    name: 'LayoutTimeMachine.ts',
    gitStatus: 'U',
    snippet: `export class LayoutTimeMachine {\n  // Alt+Z (Undo) / Alt+Shift+Z (Redo) 30-step Ring Buffer\n}`
  },
  {
    id: 'file-readme-md',
    name: 'ARCHITECTURE.md',
    gitStatus: 'M',
    snippet: `# RedDokia Next-Gen AI IDE\n- 단일 클릭: 이탤릭 프리뷰 탭(preview: true) 제자리 교체\n- 더블 클릭 또는 코드 수정(dirty): 정식 탭 승격(promotePreviewView)\n- 우측 AI Copilot: Slide-Over Drawer 오버레이 모드`
  }
];

export const FileTreeExplorerPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="lab-surface-card select-none">
    <div className="p-3.5 rounded-lg bg-[#3574F0]/12 border border-[#3574F0]/30 text-[13.5px] leading-[1.6] text-[#C5D0E6]">
      <div className="font-semibold text-[#70A7FF] mb-1">Preview &amp; Promote 워크플로우</div>
      • <b>단일 클릭</b>: 이탤릭 프리뷰 탭 교체 열기<br />
      • <b>더블 클릭</b>: 정식 탭으로 즉시 승격(고정)
    </div>

    <div className="space-y-1.5">
      {REPO_FILES.map(file => (
        <div
          key={file.id}
          onClick={() =>
            controller.openView(file.id, {
              templateId: 'ide-code-template',
              title: file.name,
              badge: file.gitStatus,
              preview: true,
              renamable: true,
              params: { snippet: file.snippet, gitStatus: file.gitStatus }
            })
          }
          onDoubleClick={() => {
            controller.openView(file.id, {
              templateId: 'ide-code-template',
              title: file.name,
              badge: file.gitStatus,
              preview: false,
              renamable: true,
              params: { snippet: file.snippet, gitStatus: file.gitStatus }
            });
            controller.promotePreviewView(file.id);
          }}
          className="px-3.5 py-2.5 rounded-[8px] hover:bg-[#3574F0]/20 border border-transparent hover:border-[#3574F0]/40 flex items-center justify-between cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <FileCode2 className="w-4 h-4 text-[#00CDD7] shrink-0" />
            <span className="truncate text-[13.5px] font-medium">{file.name}</span>
          </div>
          <span
            className={`text-[12px] font-mono font-bold px-2 py-0.5 rounded ${
              file.gitStatus === 'M'
                ? 'text-amber-400 bg-amber-500/15'
                : file.gitStatus === 'A'
                  ? 'text-emerald-400 bg-emerald-500/15'
                  : 'text-sky-400 bg-sky-500/15'
            }`}
          >
            {file.gitStatus}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export const IdeCodeEditorPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller,
  params
}) => {
  const title = viewSpec?.title || viewId;
  const fallbackSnippet =
    viewId === 'file-index-ts'
      ? REPO_FILES[0].snippet
      : viewId === 'file-readme-md'
        ? REPO_FILES[4].snippet
        : '// Select a file from Explorer';
  const snippet = (params?.snippet as string) || fallbackSnippet;

  return (
    <div className="p-5 h-full overflow-auto bg-[#0D0F14] font-mono text-[13.5px] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--rd-border)]">
        <div className="flex items-center gap-2">
          <span className="text-[#F1F3F7] font-semibold text-[15px]">{title}</span>
          <span className="text-[12.5px] text-[#00CDD7]">
            (탭 더블클릭 또는 F2로 인라인 이름 변경)
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => controller.promotePreviewView(viewId)}
            className="px-3.5 rounded-[7px] bg-[#3574F0]/20 hover:bg-[#3574F0]/35 border border-[#3574F0]/40 text-[#70A7FF] text-[13px] flex items-center gap-1.5 cursor-pointer"
          >
            <Pin className="w-3.5 h-3.5" />
            <span>정식 탭 승격</span>
          </button>
          <button
            type="button"
            onClick={() => controller.setViewDirty(viewId, true)}
            className="px-3.5 rounded-[7px] bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-300 text-[13px] cursor-pointer"
          >
            코드 수정 시뮬레이션 (dirty ●)
          </button>
          <button
            type="button"
            disabled={!controller.canUndoLayout()}
            onClick={() => controller.undoLayout()}
            className="px-3 rounded-[7px] bg-[#1B1F2A] disabled:opacity-40 border border-[#2E3442] text-[#C8CDD8] text-[13px] flex items-center gap-1.5 cursor-pointer"
            title="Alt+Z 레이아웃 타임머신 Undo"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Undo</span>
          </button>
          <button
            type="button"
            disabled={!controller.canRedoLayout()}
            onClick={() => controller.redoLayout()}
            className="px-3 rounded-[7px] bg-[#1B1F2A] disabled:opacity-40 border border-[#2E3442] text-[#C8CDD8] text-[13px] flex items-center gap-1.5 cursor-pointer"
            title="Alt+Shift+Z 레이아웃 타임머신 Redo"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Redo</span>
          </button>
        </div>
      </div>
      <pre className="leading-[1.8] text-[#D8DFEC] select-text">{snippet}</pre>
    </div>
  );
};

export const AiCopilotChatPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => {
  const isDrawer = controller.isEdgeSlotDrawer('right-top');
  return (
    <div className="lab-surface-card justify-between">
      <div className="space-y-3">
        <div className="p-4 rounded-lg bg-[#00CDD7]/12 border border-[#00CDD7]/30">
          <div className="font-semibold text-[#00CDD7] flex items-center gap-2 text-[15px]">
            <Sparkles className="w-4 h-4" />
            <span>Slide-Over AI Drawer 활성 상태: {isDrawer ? 'ON' : 'OFF'}</span>
          </div>
          <p className="text-[13.5px] text-[var(--rd-text-muted)] mt-2 leading-[1.65]">
            우측 드로어가 열리거나 좌측 테두리를 드래그해 폭을 조절해도 중앙 코드 에디터(CenterStage)의 폭은 단 1px도 줄어들지 않습니다. 에디터 영역을 클릭하면 드로어가 자동으로 접힙니다.
          </p>
        </div>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlotDrawer('right-top')}
          className="w-full rounded-[8px] font-mono text-[13px] bg-[#3574F0]/20 hover:bg-[#3574F0]/35 border border-[#3574F0]/40 text-[#70A7FF] cursor-pointer"
        >
          {isDrawer ? 'Pinned 사이드바 모드로 전환' : 'Slide-Over 드로어 모드로 전환'}
        </button>
      </div>
      <div className="p-3.5 rounded-lg bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)] text-[13.5px] text-[var(--rd-text-muted)]">
        Ask AI Copilot: &ldquo;현재 레이아웃을 2분할로 나누고 프리뷰 탭을 정식 탭으로 승격해 줘&rdquo;
      </div>
    </div>
  );
};

export const IdeTerminalPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="p-4 font-mono text-[13px] leading-[1.7] text-emerald-400 bg-[#0A0C10] h-full">
    $ npm test &amp;&amp; npm run build:lib{'\n'}
    ✓ 17 test files · 71/71 tests passed (Zero-Allocation Engine Verified)
  </div>
);

export const IdeProblemsPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <div className="lab-surface-title">Workspace Diagnostics</div>
    <p className="lab-surface-text">
      워크스페이스에 감지된 타입 또는 린트 오류가 없습니다.
    </p>
  </div>
);
