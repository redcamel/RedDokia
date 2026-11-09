import React from 'react';
import { Code2, Cpu, Sparkles } from 'lucide-react';

export interface StepMissionCardProps {
  stepNumber: string;
  specBadge?: string;
  title: string;
  atomicFeature: string;
  description: string;
  apiTags: string[];
  missions: string[];
  accentColor?: string;
  telemetry?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * 각 Step 시나리오 내부에서 핵심 아키텍처(SPEC), 실시간 엔진 텔레메트리,
 * 직접 체험할 수 있는 미션 체크리스트 및 원클릭 액션 컨트롤을 일관되게 보여주는 인터랙티브 랩 카드
 */
export const StepMissionCard: React.FC<StepMissionCardProps> = ({
  stepNumber,
  specBadge,
  title,
  atomicFeature,
  description,
  apiTags,
  missions,
  accentColor = '#3574F0',
  telemetry,
  children
}) => {
  return (
    <div className="lab-card">
      <div className="lab-card-top">
        <div className="lab-badge-row">
          <span
            className="lab-step-pill"
            style={{ backgroundColor: accentColor }}
          >
            {stepNumber}
          </span>
          {specBadge && (
            <span className="lab-spec-pill">
              <Cpu className="w-3.5 h-3.5 shrink-0" />
              <span>{specBadge}</span>
            </span>
          )}
          <span className="lab-feature-label">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{atomicFeature}</span>
          </span>
        </div>

        <div className="lab-api-tags">
          {apiTags.map(tag => (
            <span key={tag} className="lab-api-chip">
              <Code2 className="w-3.5 h-3.5 shrink-0 text-[var(--rd-accent-teal)]" />
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="lab-heading-group">
        <h2 className="lab-title">{title}</h2>
        <p className="lab-desc">{description}</p>
      </div>

      {telemetry && <div className="lab-telemetry-box">{telemetry}</div>}

      {missions.length > 0 && (
        <div className="lab-mission-box">
          <div className="lab-mission-header">
            <span>Try It Yourself — 인터랙티브 검증 미션</span>
          </div>
          <ul className="lab-mission-list">
            {missions.map((m, idx) => (
              <li key={idx} className="lab-mission-item">
                <span className="lab-mission-num">{idx + 1}</span>
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {children && <div className="lab-actions">{children}</div>}
    </div>
  );
};
