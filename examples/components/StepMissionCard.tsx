import React from 'react';
import { CheckCircle2, Code2, Sparkles } from 'lucide-react';

export interface StepMissionCardProps {
  stepNumber: string;
  title: string;
  atomicFeature: string;
  description: string;
  apiTags: string[];
  missions: string[];
  accentColor?: string;
  children?: React.ReactNode;
}

/**
 * 각 Step 예제 내부에서 "이번 스텝의 단 하나의 핵심 기능(1 Step = 1 Atomic Feature)"과
 * 직접 해볼 수 있는 미션 체크리스트 및 원클릭 액션 컨트롤을 일관되게 보여주는 카드 컴포넌트
 */
export const StepMissionCard: React.FC<StepMissionCardProps> = ({
  stepNumber,
  title,
  atomicFeature,
  description,
  apiTags,
  missions,
  accentColor = '#3574F0',
  children
}) => {
  return (
    <div className="rounded-xl border border-[var(--rd-border)] bg-[var(--rd-group-header-bg)]/35 p-5 space-y-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="h-5 px-2 rounded-[5px] text-[11px] font-mono font-semibold text-white shadow-xs tracking-wide flex items-center tabular-nums"
            style={{ backgroundColor: accentColor }}
          >
            {stepNumber}
          </span>
          <span className="text-[12px] font-mono font-semibold text-[var(--rd-accent-teal)] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{atomicFeature}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {apiTags.map(tag => (
            <span
              key={tag}
              className="h-5 px-2 rounded-[5px] bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)] text-[11px] font-mono text-[var(--rd-text-main)] flex items-center gap-1.5"
            >
              <Code2 className="w-3 h-3 text-[var(--rd-accent-teal)]" />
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

      {missions.length > 0 && (
        <div className="rounded-lg bg-[var(--rd-group-header-bg)]/50 border border-[var(--rd-border)]/80 p-3.5 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.04em] text-[var(--rd-accent-teal)] font-semibold">
            Try It Yourself — 단위 기능 체험 미션
          </div>
          <ul className="space-y-1.5 text-[12.5px] text-[var(--rd-text-main)]">
            {missions.map((m, idx) => (
              <li key={idx} className="flex items-start gap-2 leading-[1.6]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-1" />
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
