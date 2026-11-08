import React from 'react';
import { Minimize2, Ruler, ShieldAlert } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export function createStep03Views(
  widths: Record<string, number>
): RedDokiaViewSchema[] {
  const leftW = Math.round(widths['constrained-left'] || 280);
  const centerW = Math.round(widths['constrained-center'] || 440);
  const rightW = Math.round(widths['constrained-right'] || 280);

  return [
    {
      id: 'constrained-left',
      title: 'Left (min:160 / max:420 / snap)',
      icon: Minimize2,
      closable: false,
      render: () => {
        const pct = Math.max(0, Math.min(100, ((leftW - 160) / (420 - 160)) * 100));
        return (
          <div className="p-4 h-full overflow-auto space-y-3">
            <div className="rounded-xl bg-[var(--rd-group-header-bg)]/45 border border-[var(--rd-border)] p-4 space-y-2.5">
              <div className="flex items-center justify-between text-[12px] font-mono tabular-nums">
                <span className="text-[#00CDD7] font-semibold">현재 폭: {leftW} px</span>
                <span className="text-[var(--rd-text-muted)]">[160px ~ 420px]</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#3574F0] to-[#00CDD7]"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-[12.5px] text-[var(--rd-text-muted)] leading-[1.6]">
                • <strong className="text-[var(--rd-text-main)]">maxSize: 420</strong> — 오른쪽으로 아무리 당겨도 420px 이상 늘어나지 않습니다.
                <br />• <strong className="text-[var(--rd-text-main)]">snap: true</strong> — 왼쪽 끝으로 강하게 밀면 160px에서 멈추지 않고 착 붙으며 접힙니다!
              </p>
            </div>
          </div>
        );
      }
    },
    {
      id: 'constrained-center',
      title: 'Center (min:220 / Cascade Push)',
      icon: Ruler,
      closable: false,
      render: ({ controller }) => (
        <div className="p-4 h-full overflow-auto">
          <StepMissionCard
            stepNumber="STEP 03"
            title="2-Pass 크기 제약 솔버 (minSize · maxSize) & Cascade Push & Snap"
            atomicFeature="minSize · maxSize · snap"
            description="RedDokia의 2-Pass 제약 솔버(SPEC 13)는 모든 형제 패널의 최소/최대 픽셀 한계를 1px 오차 없이 보장합니다. 첫 번째 분할선을 오른쪽으로 계속 밀면 중앙 패널이 220px(minSize)에 도달한 순간 우측 패널까지 연쇄적으로 밀어내는 Cascade Push가 작동합니다."
            apiTags={['minSize: number', 'maxSize?: number', 'snap?: boolean']}
            missions={[
              '좌측 분할선을 왼쪽 끝까지 밀어 좌측 패널이 스냅(Snap-to-Collapse)으로 접히는지 확인하세요.',
              '좌측 분할선을 오른쪽으로 당겨 좌측 패널이 420px(maxSize)에서 정확히 멈추는지 확인하세요.',
              '중앙 패널 폭이 220px(minSize) 아래로 절대 줄어들지 않는 것을 게이지로 확인하세요.'
            ]}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="h-8 px-3 rounded-[7px] bg-[#3574F0]/15 border border-[#3574F0]/35 text-[12px] font-mono tabular-nums text-[#70A7FF] flex items-center">
                Center 현재 폭: {centerW} px (minSize: 220px)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => controller.toggleGroupCollapse('group-snap-left')}
                  className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
                >
                  좌측 패널 접기/펼치기
                </button>
                <button
                  type="button"
                  onClick={() => controller.resetLayout()}
                  className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white transition-colors"
                >
                  초기 크기로 리셋
                </button>
              </div>
            </div>
          </StepMissionCard>
        </div>
      )
    },
    {
      id: 'constrained-right',
      title: 'Right (min:150 / snap)',
      icon: ShieldAlert,
      closable: false,
      render: () => (
        <div className="p-4 h-full overflow-auto space-y-3">
          <div className="rounded-xl bg-[var(--rd-group-header-bg)]/45 border border-[var(--rd-border)] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[12px] font-mono tabular-nums">
              <span className="text-[#E5A00D] font-semibold">현재 폭: {rightW} px</span>
              <span className="text-[var(--rd-text-muted)]">minSize: 150px</span>
            </div>
            <p className="text-[12.5px] text-[var(--rd-text-muted)] leading-[1.6]">
              우측 분할선을 오른쪽 끝으로 강하게 밀면 <strong className="text-[var(--rd-text-main)]">snap: true</strong>에 의해 이 패널도 깔끔하게 접힙니다.
            </p>
          </div>
        </div>
      )
    }
  ];
}
