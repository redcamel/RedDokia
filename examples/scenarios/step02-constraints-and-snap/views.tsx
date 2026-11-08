import React from 'react';
import { ArrowLeftRight, Minimize2, ShieldCheck, Sliders } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step02Views: RedDokiaViewSchema[] = [
  {
    id: 'constraint-guide-center',
    title: '2-Pass Constraint & Snap Lab',
    icon: ShieldCheck,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 02"
          specBadge="SPEC 03 · 2-Pass Solver"
          title="2-Pass 크기 제약 (minSize / maxSize) · Cascade Push · 스냅 접기"
          atomicFeature="minSize · maxSize · snap: true"
          description="지오메트리 솔버는 2-Pass 클램핑 알고리즘을 통해 각 패널의 최소/최대 크기를 엄격히 보장합니다. 또한 snap: true가 지정된 패널은 최소 크기 절반 이하로 밀면 즉시 0px로 스냅되어 깔끔하게 접힙니다."
          apiTags={['minSize: 180', 'maxSize: 340', 'snap: true', 'Cascade Push']}
          missions={[
            '좌측 분할선을 왼쪽 끝까지 강하게 밀어 좌측 패널(minSize: 180, snap: true)이 0px로 스냅 폴딩되는 것을 확인해 보세요.',
            '좌측 분할선을 오른쪽으로 밀어 maxSize(340px) 상한선에서 멈추는 것을 확인해 보세요.',
            '우측 분할선을 움직이거나 아래 버튼으로 스냅 접힌 좌/우 패널을 즉시 복원해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => controller.toggleEdgeSlot('left-top')}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white transition-colors"
            >
              좌측 스냅 패널 토글 (left-top)
            </button>
            <button
              type="button"
              onClick={() => controller.toggleEdgeSlot('right-top')}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/35 text-[#00CDD7] transition-colors"
            >
              우측 스냅 패널 토글 (right-top)
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
            >
              레이아웃 초기화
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
          우측 분할선을 왼쪽 끝(90px 이하)으로 밀면 스냅 임계점이 발동하여 패널이 즉시 접힙니다.
        </p>
      </div>
    )
  },
  {
    id: 'cascade-right-panel',
    title: 'Cascade Inspector (min 190px)',
    icon: ArrowLeftRight,
    closable: false,
    render: () => (
      <div className="p-3.5 text-[12.5px] space-y-2">
        <div className="font-mono text-[11.5px] text-[#E5A00D] font-semibold">
          minSize: 190 · snap: true
        </div>
        <p className="text-[var(--rd-text-muted)] leading-[1.6]">
          중앙 스테이지(minSize: 280)와 함께 2-Pass 크기 제약 솔버에 의해 보호됩니다.
        </p>
      </div>
    )
  }
];
