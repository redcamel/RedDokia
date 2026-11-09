import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const BasicSplitGuidePanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="lab-scroll-container">
    <StepMissionCard
      stepNumber="STEP 01"
      specBadge="SPEC 01 · 26"
      title="기초 2분할 (row / col) & Sash 더블클릭 균등 분할"
      atomicFeature="type: 'row' | 'col' · Equalize"
      description="가장 단순한 선언적 레이아웃 스키마입니다. type: 'row'(좌우 분할) 또는 'col'(상하 분할)과 자식 그룹의 weight(또는 size)만 선언하면 즉시 120fps Direct-DOM 분할 레이아웃이 구동됩니다."
      apiTags={["type: 'row' | 'col'", 'weight / size', 'Double-Click Equalize']}
      missions={[
        '중앙 수직 분할선(Sash)을 좌우로 드래그하여 120fps 리사이즈를 체험해 보세요.',
        '분할선(Sash)을 더블클릭하여 좌/우 패널을 즉시 50:50 균등 비율(Equalize)로 맞추어 보세요.',
        '우측 상단 그룹 헤더의 분할 아이콘을 클릭해 런타임에 패널을 추가 분할해 보세요.'
      ]}
    >
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => controller.equalizeSplit('root-split')}
          className="bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white"
        >
          50:50 균등 분할 (equalizeSplit)
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          className="bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
        >
          초기 비율 리셋
        </button>
      </div>
    </StepMissionCard>
  </div>
);

export const BasicSplitPreviewPanel: React.FC<RedDokiaViewRenderProps> = ({
  width,
  height
}) => (
  <div className="lab-surface-center">
    <span className="lab-surface-badge">
      Live Viewport · {Math.round(width)}px × {Math.round(height)}px
    </span>
    <div className="lab-surface-title">Right Split Surface</div>
    <p className="lab-surface-text">
      상단/하단 쉘 바를 모두 숨긴 순수 미니멀 도킹 컨테이너 모드(<code>showTopBar=false</code>)입니다.
    </p>
  </div>
);
