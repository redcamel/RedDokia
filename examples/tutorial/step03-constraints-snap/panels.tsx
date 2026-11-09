import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const ConstraintGuideCenterPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="lab-scroll-container">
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
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlot('left-top')}
          className="bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white"
        >
          좌측 스냅 패널 토글
        </button>
        <button
          type="button"
          onClick={() => controller.toggleEdgeSlot('right-top')}
          className="bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/35 text-[#00CDD7]"
        >
          우측 스냅 패널 토글
        </button>
      </div>
    </StepMissionCard>
  </div>
);

export const SnapLeftPanel: React.FC<RedDokiaViewRenderProps> = ({ width }) => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">
      minSize: 180 · maxSize: 340 · snap
    </span>
    <div className="lab-surface-title">
      Left Snap Sidebar ({Math.round(width)}px)
    </div>
    <p className="lab-surface-text">
      분할선을 왼쪽 끝(90px 이하)으로 밀면 즉시 0px로 스냅되어 접힙니다.
    </p>
  </div>
);

export const CascadeRightPanel: React.FC<RedDokiaViewRenderProps> = ({
  width
}) => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">minSize: 190 · snap: true</span>
    <div className="lab-surface-title">
      Right Inspector ({Math.round(width)}px)
    </div>
    <p className="lab-surface-text">
      2-Pass 크기 제약 솔버에 의해 최소 너비가 항상 보호됩니다.
    </p>
  </div>
);
