import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const CustomTabGuidePanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-scroll-container">
    <StepMissionCard
      stepNumber="STEP 13"
      specBadge="SPEC 18 · 19 · 33"
      title="커스텀 탭 렌더러 (renderTab) · 그룹 헤더 액션 · 우클릭 메뉴 확장"
      atomicFeature="renderTab · renderGroupHeaderActions · getTabContextMenuItems"
      description="renderTab 콜백은 기본 탭 노드(defaultTab)를 인자로 전달하므로, 드래그·닫기·인라인 이름 변경 기능을 그대로 유지한 채 상태 LED나 네온 하단 바를 손쉽게 래핑할 수 있습니다."
      apiTags={[
        'renderTab({ defaultTab, isActive })',
        'renderGroupHeaderActions',
        'getTabContextMenuItems'
      ]}
      missions={[
        '상단 탭 좌측의 상태 LED 점과 활성 탭 하단의 그라데이션 네온 바(renderTab)를 확인해 보세요.',
        '각 그룹 헤더 우측 끝에 주입된 "+ Quick Task" 커스텀 액션 버튼을 클릭해 보세요.',
        '탭을 우클릭하여 컨텍스트 메뉴 하단에 추가된 커스텀 항목을 실행해 보세요.'
      ]}
    />
  </div>
);

export const CustomBuildPipelinePanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card font-mono text-[13px] text-emerald-400">
    <div>✓ Step 1: Zero-Allocation Solver Check — Passed</div>
    <div>✓ Step 2: 5-Zone Dock Compass HUD — Passed</div>
  </div>
);

export const CustomMetricsPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Header Action Slot</span>
    <div className="lab-surface-title">Live Diagnostics</div>
    <p className="lab-surface-text">
      그룹 헤더 우측의 <code>renderGroupHeaderActions</code> 슬롯을 통해 그룹별 커스텀 버튼을 배치할 수 있습니다.
    </p>
  </div>
);
