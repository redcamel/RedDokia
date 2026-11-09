import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const GuardGuideTabPanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="lab-scroll-container">
    <StepMissionCard
      stepNumber="STEP 11"
      specBadge="SPEC 11 · onBeforeCloseView"
      title="비동기 탭 닫기 인터셉터 (onBeforeCloseView Promise)"
      atomicFeature="onBeforeCloseView(viewId, viewSpec) -> Promise<boolean>"
      description="사용자가 탭의 × 버튼, 마우스 휠 클릭, 우클릭 닫기, 또는 controller.closeView()를 호출할 때 onBeforeCloseView 콜백이 실행됩니다. Promise<boolean>을 반환하여 비동기 저장 확인 모달 응답을 기다릴 수 있습니다."
      apiTags={['onBeforeCloseView', 'Promise<boolean>', 'dirty check']}
      missions={[
        '우측 "Unsaved_Scene.json (●)" 탭의 × 버튼을 클릭해 비동기 확인 모달이 뜨는지 확인해 보세요.',
        '모달에서 "취소"를 누르면 탭이 유지되고, "닫기 승인"을 누르면 탭이 닫힙니다.'
      ]}
    >
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => controller.closeView('guard-unsaved-shader')}
          className="bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-300"
        >
          Unsaved_Scene.json 닫기 시도 (Close Guard 테스트)
        </button>
        <button
          type="button"
          onClick={() => controller.resetLayout()}
          className="bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
        >
          탭 다시 열기 (Reset)
        </button>
      </div>
    </StepMissionCard>
  </div>
);

export const GuardUnsavedShaderPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  controller
}) => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">● Protected Unsaved Document</span>
    <div className="lab-surface-title">Unsaved_Scene.json</div>
    <p className="lab-surface-text">
      이 탭을 닫으려고 하면 <code>onBeforeCloseView</code> 비동기 확인 모달이 호출됩니다.
    </p>
    <div>
      <button
        type="button"
        onClick={() => controller.closeView(viewId)}
        className="bg-rose-500/20 border border-rose-500/40 text-rose-300"
      >
        이 탭 닫기 요청
      </button>
    </div>
  </div>
);
