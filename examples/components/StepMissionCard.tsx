import React from 'react';
import { CheckCircle2, Code2, Cpu, Sparkles } from 'lucide-react';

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
    <div className="rounded-xl border border-[var(--rd-border)] bg-[var(--rd-group-header-bg)]/40 p-5 space-y-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="h-5 px-2 rounded-[5px] text-[11px] font-mono font-semibold text-white shadow-xs tracking-wide flex items-center tabular-nums"
            style={{ backgroundColor: accentColor }}
          >
            {stepNumber}
          </span>
          {specBadge && (
            <span className="h-5 px-2 rounded-[5px] bg-[#00CDD7]/15 border border-[#00CDD7]/35 text-[11px] font-mono font-semibold text-[#00CDD7] flex items-center gap-1 tabular-nums">
              <Cpu className="w-3.5 h-3.5" />
              <span>{specBadge}</span>
            </span>
          )}
          <span className="text-[12px] font-mono font-semibold text-[var(--rd-accent-teal)] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>{atomicFeature}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {apiTags.map(tag => (
            <span
              key={tag}
              className="h-5 px-2 rounded-[5px] bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)] text-[11px] font-mono text-[var(--rd-text-main)] flex items-center gap-1.5"
            >
              <Code2 className="w-3.5 h-3.5 text-[var(--rd-accent-teal)]" />
              <span>{tag}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <h2 className="text-[16px] font-semibold tracking-[-0.02em] leading-snug text-[var(--rd-text-main)]">
          {title}
        </h2>
        <p className="text-[13px] text-[var(--rd-text-muted)] leading-[1.65]">
          {description}
        </p>
      </div>

      {telemetry && (
        <div className="rounded-lg bg-[#0D0F14]/70 border border-[var(--rd-border)] px-3.5 py-2.5">
          {telemetry}
        </div>
      )}

      {missions.length > 0 && (
        <div className="rounded-lg bg-[var(--rd-group-header-bg)]/55 border border-[var(--rd-border)]/80 p-3.5 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.04em] text-[var(--rd-accent-teal)] font-semibold">
            Try It Yourself — 인터랙티브 검증 미션
          </div>
          <ul className="space-y-1.5 text-[12.5px] text-[var(--rd-text-main)]">
            {missions.map((m, idx) => (
              <li key={idx} className="flex items-start gap-2 leading-[1.6]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {children && <div className="pt-0.5">{children}</div>}
    </div>
  );
};
