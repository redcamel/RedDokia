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
    <div className="rounded-xl border border-white/10 bg-black/25 p-5 space-y-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <span
            className="px-2.5 py-0.5 rounded-md text-[11.5px] font-mono font-bold text-white shadow-sm tracking-wide"
            style={{ backgroundColor: accentColor }}
          >
            {stepNumber}
          </span>
          <span className="text-[12.5px] font-mono font-semibold text-[#00CDD7] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{atomicFeature}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {apiTags.map(tag => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[11.5px] font-mono opacity-90 flex items-center gap-1.5"
            >
              <Code2 className="w-3 h-3 text-[#00CDD7]" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <h2 className="text-[17px] font-bold tracking-[-0.02em] leading-snug">
          {title}
        </h2>
        <p className="text-[13.5px] opacity-80 leading-[1.65]">
          {description}
        </p>
      </div>

      {missions.length > 0 && (
        <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3.5 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#00CDD7] font-semibold">
            Try It Yourself — 단위 기능 체험 미션
          </div>
          <ul className="space-y-1.5 text-[13px] opacity-90">
            {missions.map((m, idx) => (
              <li key={idx} className="flex items-start gap-2.5 leading-[1.6]">
                <CheckCircle2 className="w-4 h-4 text-[#57965C] shrink-0 mt-0.5" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {children && <div className="pt-1">{children}</div>}
    </div>
  );
};
