import React from 'react';
import {
  Activity,
  ChevronDown,
  ChevronUp,
  Play
} from 'lucide-react';
import type { RedDokiaController, RedDokiaLayoutState } from 'reddokia/react';
import type { PlaygroundFramework, PlaygroundLang } from './CodeInspectorDrawer';

const PgFwIcon: React.FC<{ fw: PlaygroundFramework }> = ({ fw }) => {
  if (fw === 'react') {
    return (
      <svg width={14} height={14} viewBox="-11.5 -10.23174 23 20.46348" fill="none" aria-hidden="true">
        <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    );
  }
  if (fw === 'vue') {
    return (
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M2 3h4l6 10.4L18 3h4L12 20.4 2 3z" fill="#41B883" />
        <path d="M6 3h3.6L12 7.2 14.4 3H18l-6 10.4L6 3z" fill="#35495E" />
      </svg>
    );
  }
  if (fw === 'svelte') {
    return (
      <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M19.6 5.2C18 2.8 14.7 2.1 12.2 3.7L6.7 7.2C4.8 8.4 3.9 10.6 4.4 12.8c.2.8.6 1.5 1.1 2.1-.4.7-.6 1.5-.6 2.3 0 .8.2 1.6.7 2.4 1.6 2.4 4.9 3.1 7.4 1.5l5.5-3.5c1.9-1.2 2.8-3.4 2.3-5.6-.2-.8-.6-1.5-1.1-2.1.4-.7.6-1.5.6-2.3 0-.8-.2-1.6-.7-2.4z"
          fill="#FF3E00"
        />
        <path
          d="M10.8 18.2c-1.4.4-2.9-.2-3.6-1.4-.2-.4-.4-.9-.4-1.4 0-.3.1-.7.2-1l.2-.4.4.3c.8.6 1.8.9 2.8 1l.3.1-.1.3c-.1.4 0 .8.2 1.1.4.6 1.2.8 1.8.4l4.7-3c.4-.2.6-.6.6-1.1 0-.2-.1-.5-.2-.7-.4-.6 1.1-.8-1.8-.5l-1.8 1.1c-1.4.9-3.3.5-4.3-.9-.4-.6-.6-1.3-.6-2.1 0-1.3.7-2.5 1.8-3.2l4.7-3c1.4-.4 2.9.2 3.6 1.4.2.4.4.9.4 1.4 0 .3-.1.7-.2 1l-.2.4-.4-.3c-.8-.6-1.8-.9-2.8-1l-.3-.1.1-.3c.1-.4 0-.8-.2-1.1-.4-.6-1.2-.8-1.8-.4l-4.7 3c-.4.2-.6.6-.6 1.1 0 .2.1.5.2.7.4.6 1.1.8 1.8.5l1.8-1.1c1.4-.9 3.3-.5 4.3.9.4.6.6 1.3.6 2.1 0 1.3-.7 2.5-1.8 3.2l-4.7 3z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
      <path
        d="M12.6 17.2c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-.9l1.1-.7c.2.4.5.6.9.6.5 0 .8-.2.8-.9v-4.9h1.3v4.7zm4.7 2.1c-1.3 0-2.1-.6-2.5-1.5l1.1-.6c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.1.7c-.2-.4-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 .9l.4.2c1.3.6 2 1.1 2 2.4 0 1.3-1 2-2.5 2z"
        fill="#111318"
      />
    </svg>
  );
};

const PG_FW_LABELS: Record<PlaygroundFramework, string> = {
  react: 'React',
  vue: 'Vue',
  svelte: 'Svelte',
  vanilla: 'Vanilla'
};

export interface LocalizedText {
  ko: string;
  en: string;
}

export interface CurriculumQuest {
  id: string;
  text: LocalizedText;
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
  supportedFrameworks?: PlaygroundFramework[];
  activeFramework: PlaygroundFramework;
  onSelectFramework: (fw: PlaygroundFramework) => void;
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
  onTriggerQuickAction,
  controllerReady,
  layoutState,
  controller,
  collapsed,
  onToggleCollapsed,
  telemetryOpen,
  onToggleTelemetry,
  resizeDomRef,
  lang,
  supportedFrameworks,
  activeFramework,
  onSelectFramework
}) => {
  const treeStats = layoutState
    ? countTreeGroups(layoutState.rootGrid)
    : { groups: 0, views: 0 };
  const floatingCount = layoutState?.floatingGroups?.length ?? 0;
  const popoutCount = controller ? controller.getPopoutViewIds().length : 0;
  const canUndo = controller ? controller.canUndoLayout() : false;
  const canRedo = controller ? controller.canRedoLayout() : false;

  const frameworkSwitch =
    supportedFrameworks && supportedFrameworks.length > 0 ? (
      <div
        className="pg-fw-switch"
        role="tablist"
        aria-label="Target framework runtime"
      >
        {supportedFrameworks.map(fw => (
          <button
            key={fw}
            type="button"
            role="tab"
            aria-selected={activeFramework === fw}
            onClick={() => onSelectFramework(fw)}
            title={
              fw === 'vanilla'
                ? 'Run live with reddokia'
                : `Run live with reddokia/${fw}`
            }
            className={`pg-fw-btn ${
              activeFramework === fw ? 'pg-fw-btn-active' : ''
            }`}
          >
            <PgFwIcon fw={fw} />
            <span>{PG_FW_LABELS[fw]}</span>
          </button>
        ))}
      </div>
    ) : null;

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
        ? '실습 가이드'
        : 'TRY IT';

  return (
    <section className="pg-guide-banner" aria-label="Interactive Example Guide">
      {collapsed ? (
        <div className="pg-guide-compact-bar">
          <div className="pg-guide-compact-left">
            <span className="pg-guide-eyebrow">{eyebrowLabel}</span>
            <h1 className="pg-guide-title pg-guide-title-compact">
              {title[lang]}
            </h1>
          </div>

          <div className="pg-guide-compact-right">
            {frameworkSwitch}
            {utilityControls}
          </div>
        </div>
      ) : (
        <div className="pg-guide-grid">
          <div className="pg-guide-col-info">
            <div className="pg-guide-heading-row">
              <span className="pg-guide-eyebrow">{eyebrowLabel}</span>
              <h1 className="pg-guide-title">{title[lang]}</h1>
            </div>

            <p className="pg-guide-summary">{summary[lang]}</p>

            {(apiTags.length > 0 || frameworkSwitch) && (
              <div className="pg-guide-meta-grid">
                {apiTags.length > 0 && (
                  <>
                    <span className="pg-guide-api-label">API</span>
                    <div className="pg-guide-api-inline">
                      {apiTags.map((tag, idx) => (
                        <React.Fragment key={tag}>
                          {idx > 0 && (
                            <span
                              className="pg-guide-api-dot"
                              aria-hidden="true"
                            >
                              ·
                            </span>
                          )}
                          <code className="pg-guide-api-token">{tag}</code>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                )}

                {frameworkSwitch && (
                  <>
                    <span className="pg-guide-api-label">RUNTIME</span>
                    <div className="pg-guide-fw-row">{frameworkSwitch}</div>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="pg-guide-col-interactive">
            <div className="pg-guide-interactive-head">
              <span className="pg-guide-mission-label">{missionHeading}</span>
              {utilityControls}
            </div>

            {quests.length > 0 && (
              <div className="pg-guide-quest-list">
                {quests.map(quest => (
                  <div key={quest.id} className="pg-guide-quest-row">
                    <span className="pg-quest-dot" aria-hidden="true" />
                    <span className="pg-guide-quest-text">
                      {quest.text[lang]}
                    </span>
                  </div>
                ))}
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
