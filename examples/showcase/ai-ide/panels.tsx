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

// ============================================================================
// Static Module-Level Styles (Zero-Allocation per Render)
// ============================================================================

const PANEL_SURFACE_STYLE: React.CSSProperties = {
  height: '100%',
  overflow: 'auto',
  padding: 16,
  backgroundColor: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 12
};

const EXPLORER_SURFACE_STYLE: React.CSSProperties = {
  ...PANEL_SURFACE_STYLE,
  userSelect: 'none'
};

const PANEL_TITLE_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.35,
  color: 'var(--rd-text-main)'
};

const PANEL_BODY_TEXT_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 14,
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)'
};

const WORKFLOW_CALLOUT_STYLE: React.CSSProperties = {
  padding: 14,
  borderRadius: 8,
  backgroundColor: 'color-mix(in srgb, var(--rd-accent) 12%, transparent)',
  border: '1px solid color-mix(in srgb, var(--rd-accent) 32%, transparent)',
  fontSize: 14,
  lineHeight: 1.6,
  color: 'var(--rd-text-main)'
};

const WORKFLOW_CALLOUT_TITLE_STYLE: React.CSSProperties = {
  fontWeight: 600,
  fontSize: 14,
  color: 'var(--rd-accent)',
  marginBottom: 4
};

const FILE_LIST_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 6
};

const FILE_ROW_STYLE: React.CSSProperties = {
  minHeight: 38,
  padding: '8px 12px',
  borderRadius: 8,
  backgroundColor: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 10,
  cursor: 'pointer'
};

const FILE_ROW_LEFT_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  minWidth: 0
};

const FILE_ICON_STYLE: React.CSSProperties = {
  color: 'var(--rd-accent-teal)',
  flexShrink: 0
};

const FILE_NAME_STYLE: React.CSSProperties = {
  fontSize: 14,
  fontWeight: 500,
  color: 'var(--rd-text-main)',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
};

const GIT_BADGE_BASE_STYLE: React.CSSProperties = {
  fontSize: 12,
  fontFamily: 'var(--rd-font-mono)',
  fontWeight: 700,
  padding: '2px 8px',
  borderRadius: 5,
  flexShrink: 0
};

const GIT_BADGE_STYLES: Record<RepoFileItem['gitStatus'], React.CSSProperties> = {
  M: {
    ...GIT_BADGE_BASE_STYLE,
    color: 'var(--rd-color-warning)',
    backgroundColor: 'color-mix(in srgb, var(--rd-color-warning) 16%, transparent)'
  },
  A: {
    ...GIT_BADGE_BASE_STYLE,
    color: 'var(--rd-color-success)',
    backgroundColor: 'color-mix(in srgb, var(--rd-color-success) 16%, transparent)'
  },
  U: {
    ...GIT_BADGE_BASE_STYLE,
    color: 'var(--rd-accent)',
    backgroundColor: 'color-mix(in srgb, var(--rd-accent) 16%, transparent)'
  }
};

const CODE_EDITOR_SURFACE_STYLE: React.CSSProperties = {
  padding: 20,
  height: '100%',
  overflow: 'auto',
  backgroundColor: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13.5,
  display: 'flex',
  flexDirection: 'column',
  gap: 16
};

const CODE_EDITOR_HEADER_STYLE: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 10,
  paddingBottom: 12,
  borderBottom: '1px solid var(--rd-border)'
};

const CODE_EDITOR_TITLE_GROUP_STYLE: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  gap: 8
};

const CODE_EDITOR_TITLE_STYLE: React.CSSProperties = {
  color: 'var(--rd-text-main)',
  fontWeight: 600,
  fontSize: 16
};

const CODE_EDITOR_HINT_STYLE: React.CSSProperties = {
  fontSize: 12.5,
  color: 'var(--rd-accent-teal)'
};

const CODE_EDITOR_ACTIONS_STYLE: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 8
};

const PROMOTE_BTN_STYLE: React.CSSProperties = {
  minHeight: 32,
  padding: '6px 12px',
  borderRadius: 7,
  backgroundColor: 'color-mix(in srgb, var(--rd-accent) 16%, transparent)',
  border: '1px solid color-mix(in srgb, var(--rd-accent) 40%, transparent)',
  color: 'var(--rd-accent)',
  fontFamily: 'var(--rd-font-sans)',
  fontSize: 13,
  fontWeight: 600,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  cursor: 'pointer'
};

const DIRTY_BTN_STYLE: React.CSSProperties = {
  minHeight: 32,
  padding: '6px 12px',
  borderRadius: 7,
  backgroundColor: 'color-mix(in srgb, var(--rd-color-warning) 16%, transparent)',
  border: '1px solid color-mix(in srgb, var(--rd-color-warning) 40%, transparent)',
  color: 'var(--rd-color-warning)',
  fontFamily: 'var(--rd-font-sans)',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer'
};

const HISTORY_BTN_STYLE: React.CSSProperties = {
  minHeight: 32,
  padding: '6px 12px',
  borderRadius: 7,
  backgroundColor: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  cursor: 'pointer'
};

const HISTORY_BTN_DISABLED_STYLE: React.CSSProperties = {
  ...HISTORY_BTN_STYLE,
  opacity: 0.45,
  cursor: 'not-allowed'
};

const CODE_SNIPPET_PRE_STYLE: React.CSSProperties = {
  margin: 0,
  lineHeight: 1.8,
  fontSize: 13.5,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-text-main)',
  userSelect: 'text',
  whiteSpace: 'pre-wrap'
};

const COPILOT_SURFACE_STYLE: React.CSSProperties = {
  ...PANEL_SURFACE_STYLE,
  justifyContent: 'space-between'
};

const COPILOT_TOP_STACK_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 12
};

const COPILOT_STATUS_CARD_STYLE: React.CSSProperties = {
  padding: 16,
  borderRadius: 8,
  backgroundColor: 'color-mix(in srgb, var(--rd-accent-teal) 12%, transparent)',
  border: '1px solid color-mix(in srgb, var(--rd-accent-teal) 35%, transparent)'
};

const COPILOT_STATUS_TITLE_STYLE: React.CSSProperties = {
  fontWeight: 600,
  color: 'var(--rd-accent-teal)',
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  fontSize: 16
};

const COPILOT_STATUS_DESC_STYLE: React.CSSProperties = {
  fontSize: 14,
  color: 'var(--rd-text-muted)',
  margin: '8px 0 0 0',
  lineHeight: 1.65
};

const COPILOT_DRAWER_BTN_STYLE: React.CSSProperties = {
  width: '100%',
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  fontWeight: 600,
  backgroundColor: 'color-mix(in srgb, var(--rd-accent) 16%, transparent)',
  border: '1px solid color-mix(in srgb, var(--rd-accent) 40%, transparent)',
  color: 'var(--rd-accent)',
  cursor: 'pointer'
};

const COPILOT_PROMPT_BOX_STYLE: React.CSSProperties = {
  padding: 14,
  borderRadius: 8,
  backgroundColor: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  fontSize: 14,
  lineHeight: 1.55,
  color: 'var(--rd-text-muted)'
};

const TERMINAL_SURFACE_STYLE: React.CSSProperties = {
  padding: 16,
  height: '100%',
  overflow: 'auto',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  lineHeight: 1.7,
  color: 'var(--rd-color-success)',
  backgroundColor: 'var(--rd-editor-bg)',
  whiteSpace: 'pre-wrap'
};

export const FileTreeExplorerPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div style={EXPLORER_SURFACE_STYLE}>
    <div style={WORKFLOW_CALLOUT_STYLE}>
      <div style={WORKFLOW_CALLOUT_TITLE_STYLE}>Preview &amp; Promote 워크플로우</div>
      • <b>단일 클릭</b>: 이탤릭 프리뷰 탭 교체 열기<br />
      • <b>더블 클릭</b>: 정식 탭으로 즉시 승격(고정)
    </div>

    <div style={FILE_LIST_STYLE}>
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
          style={FILE_ROW_STYLE}
        >
          <div style={FILE_ROW_LEFT_STYLE}>
            <FileCode2 size={16} style={FILE_ICON_STYLE} />
            <span style={FILE_NAME_STYLE}>{file.name}</span>
          </div>
          <span style={GIT_BADGE_STYLES[file.gitStatus]}>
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
  const canUndo = controller.canUndoLayout();
  const canRedo = controller.canRedoLayout();

  return (
    <div style={CODE_EDITOR_SURFACE_STYLE}>
      <div style={CODE_EDITOR_HEADER_STYLE}>
        <div style={CODE_EDITOR_TITLE_GROUP_STYLE}>
          <span style={CODE_EDITOR_TITLE_STYLE}>{title}</span>
          <span style={CODE_EDITOR_HINT_STYLE}>
            (탭 더블클릭 또는 F2로 인라인 이름 변경)
          </span>
        </div>
        <div style={CODE_EDITOR_ACTIONS_STYLE}>
          <button
            type="button"
            onClick={() => controller.promotePreviewView(viewId)}
            style={PROMOTE_BTN_STYLE}
          >
            <Pin size={14} />
            <span>정식 탭 승격</span>
          </button>
          <button
            type="button"
            onClick={() => controller.setViewDirty(viewId, true)}
            style={DIRTY_BTN_STYLE}
          >
            코드 수정 시뮬레이션 (dirty ●)
          </button>
          <button
            type="button"
            disabled={!canUndo}
            onClick={() => controller.undoLayout()}
            style={canUndo ? HISTORY_BTN_STYLE : HISTORY_BTN_DISABLED_STYLE}
            title="Alt+Z 레이아웃 타임머신 Undo"
          >
            <RotateCcw size={14} />
            <span>Undo</span>
          </button>
          <button
            type="button"
            disabled={!canRedo}
            onClick={() => controller.redoLayout()}
            style={canRedo ? HISTORY_BTN_STYLE : HISTORY_BTN_DISABLED_STYLE}
            title="Alt+Shift+Z 레이아웃 타임머신 Redo"
          >
            <RotateCw size={14} />
            <span>Redo</span>
          </button>
        </div>
      </div>
      <pre style={CODE_SNIPPET_PRE_STYLE}>{snippet}</pre>
    </div>
  );
};

export const AiCopilotChatPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => {
  const isDrawer = controller.isEdgeSlotDrawer('right-top');
  return (
    <div style={COPILOT_SURFACE_STYLE}>
      <div style={COPILOT_TOP_STACK_STYLE}>
        <div style={COPILOT_STATUS_CARD_STYLE}>
          <div style={COPILOT_STATUS_TITLE_STYLE}>
            <Sparkles size={16} />
            <span>Slide-Over AI Drawer 활성 상태: {isDrawer ? 'ON' : 'OFF'}</span>
          </div>
          <p style={COPILOT_STATUS_DESC_STYLE}>
            우측 드로어가 열리거나 좌측 테두리를 드래그해 폭을 조절해도 중앙 코드 에디터(CenterStage)의 폭은 단 1px도 줄어들지 않습니다. 에디터 영역을 클릭하면 드로어가 자동으로 접힙니다.
          </p>
        </div>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlotDrawer('right-top')}
          style={COPILOT_DRAWER_BTN_STYLE}
        >
          {isDrawer ? 'Pinned 사이드바 모드로 전환' : 'Slide-Over 드로어 모드로 전환'}
        </button>
      </div>
      <div style={COPILOT_PROMPT_BOX_STYLE}>
        Ask AI Copilot: &ldquo;현재 레이아웃을 2분할로 나누고 프리뷰 탭을 정식 탭으로 승격해 줘&rdquo;
      </div>
    </div>
  );
};

export const IdeTerminalPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={TERMINAL_SURFACE_STYLE}>
    $ npm test &amp;&amp; npm run build:lib{'\n'}
    ✓ 18 test files · 75/75 tests passed (Zero-Allocation Engine Verified)
  </div>
);

export const IdeProblemsPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={PANEL_SURFACE_STYLE}>
    <div style={PANEL_TITLE_STYLE}>Workspace Diagnostics</div>
    <p style={PANEL_BODY_TEXT_STYLE}>
      워크스페이스에 감지된 타입 또는 린트 오류가 없습니다.
    </p>
  </div>
);
