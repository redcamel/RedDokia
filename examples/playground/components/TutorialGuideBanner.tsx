import React from 'react';
import {
  Activity,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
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
  category?: 'tutorial' | 'showcase';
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
  category = 'tutorial',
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

  const utilityControls = (
    <div className="pg-guide-util-btns">
      <button
        type="button"
        onClick={onToggleTelemetry}
        title={
          lang === 'ko'
            ? '실시간 엔진 상태 및 120fps 리사이즈 텔레메트리 열기/닫기'
            : 'Toggle live engine state & 120fps resize telemetry'
        }
        aria-label="Toggle telemetry"
        className={`pg-guide-ghost-btn ${
          telemetryOpen ? 'pg-guide-ghost-btn-active' : ''
        }`}
      >
        <Activity size={14} />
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
        aria-label={collapsed ? 'Expand guide' : 'Collapse guide'}
        className="pg-guide-ghost-btn"
      >
        {collapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
      </button>
    </div>
  );

  const eyebrowLabel =
    category === 'showcase' ? stepIndexBadge : `STEP ${stepIndexBadge}`;
  const missionHeading =
    category === 'showcase'
      ? lang === 'ko'
        ? '핵심 기능 체험'
        : 'HIGHLIGHTS'
      : lang === 'ko'
        ? '실습 미션'
        : 'TRY IT';

  return (
    <section className="pg-guide-banner" aria-label="Interactive Example Guide">
      {collapsed ? (
        /* Slim 1-Line Compact Bar */
        <div className="pg-guide-compact-bar">
          <div className="pg-guide-compact-left">
            <span className="pg-guide-eyebrow">{eyebrowLabel}</span>
            <h1 className="pg-guide-title pg-guide-title-compact">
              {title[lang]}
            </h1>
          </div>

          <div className="pg-guide-compact-right">
            {quests.length > 0 && (
              <span
                className={`pg-guide-progress-inline ${
                  allDone ? 'pg-guide-progress-inline-done' : ''
                }`}
              >
                <CheckCircle2 size={14} className="pg-shrink-0" />
                <span>
                  {doneCount}/{quests.length}
                </span>
              </span>
            )}
            {utilityControls}
          </div>
        </div>
      ) : (
        /* Decluttered 2-Column Editorial Glass HUD (Left: Concept & API | Right: Quests & Actions) */
        <div className="pg-guide-grid">
          <div className="pg-guide-col-info">
            <div className="pg-guide-heading-row">
              <span className="pg-guide-eyebrow">{eyebrowLabel}</span>
              <h1 className="pg-guide-title">{title[lang]}</h1>
            </div>

            <p className="pg-guide-summary">{summary[lang]}</p>

            {apiTags.length > 0 && (
              <div className="pg-guide-api-inline">
                <span className="pg-guide-api-label">API</span>
                {apiTags.map((tag, idx) => (
                  <React.Fragment key={tag}>
                    {idx > 0 && (
                      <span className="pg-guide-api-dot" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <code className="pg-guide-api-token">{tag}</code>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          <div className="pg-guide-col-interactive">
            <div className="pg-guide-interactive-head">
              <span
                className={`pg-guide-mission-label ${
                  allDone ? 'pg-guide-mission-label-done' : ''
                }`}
              >
                {missionHeading}{' '}
                {quests.length > 0 ? `${doneCount}/${quests.length}` : ''}
              </span>
              {utilityControls}
            </div>

            {quests.length > 0 && (
              <div className="pg-guide-quest-list">
                {quests.map(quest => {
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
                      className={`pg-guide-quest-row ${
                        isDone ? 'pg-guide-quest-row-done' : ''
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 size={16} className="pg-quest-icon-done" />
                      ) : (
                        <Circle size={14} className="pg-quest-icon-idle" />
                      )}
                      <span className="pg-guide-quest-text">
                        {quest.text[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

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
                    }`}
                  >
                    <Play size={12} className="pg-shrink-0" />
                    <span>{action.label[lang]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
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
