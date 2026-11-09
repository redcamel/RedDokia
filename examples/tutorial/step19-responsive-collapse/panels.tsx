import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const RespGuideCenterPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-scroll-container">
    <StepMissionCard
      stepNumber="STEP 19"
      specBadge="SPEC 28 · Responsive Auto-Collapse"
      title="반응형 자동 축소 엔진 (right < 920px → left < 680px → bottom < 480px)"
      atomicFeature="responsiveCollapse · +32px Hysteresis"
      description="뷰포트 크기가 줄어들 때 중앙 작업 영역(CenterStage)을 보호하기 위해 우측 사이드바(<920px) → 좌측 사이드바(<680px) → 하단 독(<480px) 순서로 자동 접힘이 작동하며, 화면이 다시 넓어지면 +32px 히스테리시스 버퍼를 거쳐 자동 복원됩니다."
      apiTags={[
        'responsiveCollapse: true',
        'right < 920px',
        'left < 680px',
        'hysteresis: 32px'
      ]}
      missions={[
        '상단 시뮬레이터 바의 슬라이더나 프리셋 버튼("840px", "620px")을 클릭해 우측 패널과 좌측 패널이 우선순위에 따라 자동 접히는지 확인해 보세요.',
        '"Full (100%)" 버튼을 눌러 자동 접혔던 패널들이 원래 상태로 자동 복원되는지 확인해 보세요.'
      ]}
    />
  </div>
);

export const RespViewLeftPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Left &lt; 680px Auto-Hide</span>
    <p className="lab-surface-text">
      컨테이너 폭이 <b>680px 미만</b>이 되면 자동으로 접히고 <b>712px 이상</b>에서 복원됩니다.
    </p>
  </div>
);

export const RespViewRightPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Right &lt; 920px Auto-Hide</span>
    <p className="lab-surface-text">
      컨테이너 폭이 <b>920px 미만</b>이 되면 1순위로 자동 접히고 <b>952px 이상</b>에서 복원됩니다.
    </p>
  </div>
);

export const RespViewBottomPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Bottom &lt; 480px Auto-Hide</span>
    <p className="lab-surface-text">
      컨테이너 높이가 <b>480px 미만</b>일 때 자동 접힙니다.
    </p>
  </div>
);
