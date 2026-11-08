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
    <div className="rounded-xl border border-white/10 bg-black/25 p-4 space-y-3.5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="px-2 py-0.5 rounded text-[10px] font-mono font-bold text-white shadow-sm"
            style={{ backgroundColor: accentColor }}
          >
            {stepNumber}
          </span>
          <span className="text-[11px] font-mono font-semibold text-[#00CDD7] flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>{atomicFeature}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {apiTags.map(tag => (
            <span
              key={tag}
              className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono opacity-85 flex items-center gap-1"
            >
              <Code2 className="w-2.5 h-2.5 text-[#00CDD7]" />
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-bold tracking-tight">{title}</h2>
        <p className="text-xs opacity-75 leading-relaxed mt-1">{description}</p>
      </div>

      {missions.length > 0 && (
        <div className="rounded-lg bg-white/[0.03] border border-white/5 p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#00CDD7] font-semibold">
            Try It Yourself — 단위 기능 체험 미션
          </div>
          <ul className="space-y-1 text-xs opacity-85">
            {missions.map((m, idx) => (
              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#57965C] shrink-0 mt-0.5" />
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
