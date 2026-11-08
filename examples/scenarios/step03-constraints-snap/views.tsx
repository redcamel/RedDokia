import React from 'react';
import { ArrowLeftRight, Minimize2, ShieldCheck } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step03Views: RedDokiaViewSchema[] = [
  {
    id: 'constraint-guide-center',
    title: '2-Pass Constraint & Snap Lab',
    icon: ShieldCheck,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 03"
          specBadge="SPEC 03 · 2-Pass Solver"
          title="2-Pass 크기 제약 (minSize / maxSize) & 스냅 폴딩 (snap)"
          atomicFeature="minSize · maxSize · snap: true"
          description="지오메트리 솔버는 2-Pass 클램핑으로 각 패널의 최소/최대 크기를 엄격히 보호합니다. snap: true가 설정된 패널은 최소 크기 절반 이하로 당기면 즉시 0px로 스냅되어 접힙니다."
          apiTags={['minSize: 180', 'maxSize: 340', 'snap: true']}
          missions={[
            '좌측 분할선을 왼쪽 끝으로 밀어 좌측 패널(minSize: 180, snap: true)이 0px로 스냅 접기되는지 확인해 보세요.',
            '좌측 분할선을 오른쪽으로 밀어 maxSize(340px) 상한선에서 멈추는지 확인해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => controller.toggleEdgeSlot('left-top')}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white transition-colors"
            >
              좌측 스냅 패널 토글
            </button>
            <button
              type="button"
              onClick={() => controller.toggleEdgeSlot('right-top')}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/35 text-[#00CDD7] transition-colors"
            >
              우측 스냅 패널 토글
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'snap-left-panel',
    title: 'Snap Sidebar (180~340px)',
    icon: Minimize2,
    closable: false,
    render: () => (
      <div className="p-3.5 text-[12.5px] space-y-2">
        <div className="font-mono text-[11.5px] text-[#00CDD7] font-semibold">
          minSize: 180 · maxSize: 340 · snap: true
        </div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">
          분할선을 왼쪽 끝(90px 이하)으로 밀면 즉시 스냅 접힙니다.
        </p>
      </div>
    )
  },
  {
    id: 'cascade-right-panel',
    title: 'Right Inspector (min 190px)',
    icon: ArrowLeftRight,
    closable: false,
    render: () => (
      <div className="p-3.5 text-[12.5px] space-y-2">
        <div className="font-mono text-[11.5px] text-[#E5A00D] font-semibold">
          minSize: 190 · snap: true
        </div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">
          2-Pass 크기 제약 솔버에 의해 최소 너비가 보호됩니다.
        </p>
      </div>
    )
  }
];
