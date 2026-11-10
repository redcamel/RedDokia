import React from 'react';
import {
  Activity,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Code2,
  Play
} from 'lucide-react';
import type { RedDokiaController, RedDokiaLayoutState } from 'reddokia';
import type { PlaygroundLang } from './CodeInspectorDrawer';

export interface LocalizedText {
  ko: string;
  en: string;
}

export interface QuestEvalContext {
  controller: RedDokiaController | null;
  layoutState: RedDokiaLayoutState | null;
  initialLayoutSig: string | null;
  currentLayoutSig: string | null;
  layoutChangeCount: number;
  resizeCount: number;
  quickActionIdsTriggered: ReadonlySet<string>;
}

export interface CurriculumQuest {
  id: string;
  text: LocalizedText;
  check?: (ctx: QuestEvalContext) => boolean;
}

export interface CurriculumQuickAction {
  id: string;
  label: LocalizedText;
  tone?: 'primary' | 'teal' | 'amber' | 'neutral';
  run: (controller: RedDokiaController) => void;
}

export interface TutorialGuideBannerProps {
  stepIndexBadge: string;
  title: LocalizedText;
  summary: LocalizedText;
  apiTags: string[];
  quests: CurriculumQuest[];
  quickActions: CurriculumQuickAction[];
  completedQuestIds: ReadonlySet<string>;
  onToggleQuestManual: (questId: string) => void;
  onTriggerQuickAction: (action: CurriculumQuickAction) => void;
  controllerReady: boolean;
  layoutState: RedDokiaLayoutState | null;
  controller: RedDokiaController | null;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  telemetryOpen: boolean;
  onToggleTelemetry: () => void;
  resizeDomRef: React.RefObject<HTMLSpanElement | null>;
  lang: PlaygroundLang;
}

function countTreeGroups(node: any): { groups: number; views: number } {
  if (!node) return { groups: 0, views: 0 };
  if (node.type === 'group') {
    return {
      groups: node.collapsed ? 0 : 1,
      views: Array.isArray(node.views) ? node.views.length : 0
    };
  }
  let groups = 0;
  let views = 0;
  if (Array.isArray(node.children)) {
    for (let i = 0; i < node.children.length; i++) {
      const sub = countTreeGroups(node.children[i]);
      groups += sub.groups;
      views += sub.views;
    }
  }
  return { groups, views };
}

export const TutorialGuideBanner: React.FC<TutorialGuideBannerProps> = ({
  stepIndexBadge,
  title,
  summary,
  apiTags,
  quests,
  quickActions,
  completedQuestIds,
  onToggleQuestManual,
  onTriggerQuickAction,
  controllerReady,
  layoutState,
  controller,
  collapsed,
  onToggleCollapsed,
  telemetryOpen,
  onToggleTelemetry,
  resizeDomRef,
  lang
}) => {
  const doneCount = quests.reduce(
    (acc, q) => acc + (completedQuestIds.has(q.id) ? 1 : 0),
    0
  );
  const allDone = quests.length > 0 && doneCount === quests.length;

  const treeStats = layoutState
    ? countTreeGroups(layoutState.rootGrid)
    : { groups: 0, views: 0 };
  const floatingCount = layoutState?.floatingGroups?.length ?? 0;
  const popoutCount = controller ? controller.getPopoutViewIds().length : 0;
  const canUndo = controller ? controller.canUndoLayout() : false;
  const canRedo = controller ? controller.canRedoLayout() : false;

  return (
    <section className="pg-guide-banner" aria-label="Tutorial Interactive Guide">
      {/* Top Row: Step Badge + Title + API Chips + Quest Progress + Controls */}
      <div className="pg-guide-top">
        <div className="pg-guide-top-left">
          <span className="pg-guide-step-pill">STEP {stepIndexBadge}</span>
          <h1 className="pg-guide-title">{title[lang]}</h1>
          <div className="pg-guide-api-list">
            {apiTags.map(tag => (
              <span key={tag} className="pg-guide-api-chip">
                <Code2 className="w-3.5 h-3.5 shrink-0 text-[#00CDD7]" />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="pg-guide-top-right">
          {quests.length > 0 && (
            <span
              className={`pg-guide-quest-counter ${
                allDone ? 'pg-guide-quest-counter-done' : ''
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                {doneCount}/{quests.length}{' '}
                {lang === 'ko' ? '미션 달성' : 'Quests'}
              </span>
            </span>
          )}

          <button
            type="button"
            onClick={onToggleTelemetry}
            title={
              lang === 'ko'
                ? '실시간 엔진 상태 및 120fps 리사이즈 텔레메트리 열기/닫기'
                : 'Toggle live engine state & 120fps resize telemetry'
            }
            className={`pg-guide-mini-btn cursor-pointer ${
              telemetryOpen ? 'pg-guide-mini-btn-active' : ''
            }`}
          >
            <Activity className="w-3.5 h-3.5 shrink-0" />
            <span>Telemetry</span>
          </button>

          <button
            type="button"
            onClick={onToggleCollapsed}
            title={
              collapsed
                ? lang === 'ko'
                  ? '튜토리얼 가이드 펼치기'
                  : 'Expand tutorial guide'
                : lang === 'ko'
                  ? '튜토리얼 가이드 접기'
                  : 'Collapse tutorial guide'
            }
            className="pg-guide-mini-btn cursor-pointer"
          >
            {collapsed ? (
              <>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'ko' ? '펼치기' : 'Expand'}</span>
              </>
            ) : (
              <>
                <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'ko' ? '접기' : 'Compact'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Expanded Body: Summary + External Quick Actions + Auto-Verified Quests */}
      {!collapsed && (
        <div className="pg-guide-body">
          <div className="pg-guide-summary-row">
            <p className="pg-guide-summary">{summary[lang]}</p>

            {quickActions.length > 0 && (
              <div className="pg-guide-actions">
                {quickActions.map(action => (
                  <button
                    key={action.id}
                    type="button"
                    disabled={!controllerReady}
                    onClick={() => onTriggerQuickAction(action)}
                    className={`pg-guide-action-btn pg-guide-action-${
                      action.tone || 'primary'
                    } cursor-pointer`}
                  >
                    <Play className="w-3.5 h-3.5 shrink-0" />
                    <span>{action.label[lang]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {quests.length > 0 && (
            <div className="pg-guide-quests">
              {quests.map((quest, idx) => {
                const isDone = completedQuestIds.has(quest.id);
                return (
                  <button
                    key={quest.id}
                    type="button"
                    onClick={() => onToggleQuestManual(quest.id)}
                    title={
                      lang === 'ko'
                        ? '워크벤치를 직접 조작하면 자동으로 달성되며, 클릭하여 직접 체크할 수도 있습니다.'
                        : 'Automatically verified when performed on the workbench, or click to toggle.'
                    }
                    className={`pg-guide-quest-item cursor-pointer ${
                      isDone ? 'pg-guide-quest-item-done' : ''
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                    ) : (
                      <Circle className="w-4 h-4 shrink-0 text-[#68738A]" />
                    )}
                    <span className="pg-guide-quest-num">Q{idx + 1}</span>
                    <span className="pg-guide-quest-text">
                      {quest.text[lang]}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Optional Zero-Allocation Live Engine Telemetry Strip */}
      {telemetryOpen && (
        <div className="pg-guide-telemetry">
          <span className="pg-telemetry-item">
            <b>ActiveGroup:</b> {layoutState?.activeGroupId || '-'}
          </span>
          <span className="pg-telemetry-item">
            <b>VisibleGroups:</b> {treeStats.groups} ({treeStats.views} tabs)
          </span>
          <span className="pg-telemetry-item">
            <b>Float/Popout:</b> {floatingCount} / {popoutCount}
          </span>
          <span className="pg-telemetry-item">
            <b>History:</b> Undo={String(canUndo)} · Redo={String(canRedo)}
          </span>
          <span className="pg-telemetry-item">
            <b>Theme:</b> {layoutState?.themeId || 'dark'}
          </span>
          <span className="pg-telemetry-item pg-telemetry-resize">
            <b>120fps Resize:</b>{' '}
            <span ref={resizeDomRef}>
              {lang === 'ko' ? '대기 중 (Sash 드래그)' : 'Idle (Drag Sash)'}
            </span>
          </span>
        </div>
      )}
    </section>
  );
};
