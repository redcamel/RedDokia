import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const DirtyBadgeGuidePanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => {
  const [errCount, setErrCount] = useState(3);
  return (
    <div className="lab-scroll-container">
      <StepMissionCard
        stepNumber="STEP 10"
        specBadge="SPEC 10 · Dirty & Badge"
        title="미저장 표시자 (dirty ●) · 알림 배지 (badge) & 런타임 패치"
        atomicFeature="dirty · badge · setViewDirty · updateView"
        description="setViewDirty(id, boolean)와 updateView(id, patch)를 통해 레이아웃 트리를 재컴파일하지 않고도 특정 탭의 미저장 도트(●), 카운트 배지, 제목을 실시간으로 갱신할 수 있습니다."
        apiTags={[
          'dirty: boolean',
          'badge: string | number',
          'setViewDirty(id, bool)',
          'updateView(id, patch)'
        ]}
        missions={[
          '상단 "Shader_Draft.wgsl" 탭 우측의 시안색 미저장 도트(●)에 마우스를 올리면 닫기(×) 아이콘으로 전환되는 것을 확인해 보세요.',
          '아래 버튼들로 미저장 상태와 Diagnostics 배지 숫자를 실시간 변경해 보세요.'
        ]}
      >
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => controller.setViewDirty('dirty-editor-doc', true)}
            className="bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-300"
          >
            Shader 탭 dirty: true 설정
          </button>
          <button
            type="button"
            onClick={() => controller.setViewDirty('dirty-editor-doc', false)}
            className="bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/40 text-emerald-300"
          >
            Shader 탭 저장 완료 (dirty: false)
          </button>
          <button
            type="button"
            onClick={() => {
              const next = errCount + 1;
              setErrCount(next);
              controller.updateView('badge-diagnostics-panel', {
                badge: `${next} ERR`
              });
            }}
            className="bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white"
          >
            <Bell className="w-4 h-4" />
            <span>Diagnostics 배지 카운트 증가 ({errCount} ERR)</span>
          </button>
        </div>
      </StepMissionCard>
    </div>
  );
};

export const DirtyEditorDocPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  controller
}) => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Unsaved Draft Document</span>
    <div className="lab-surface-title">Shader_Draft.wgsl</div>
    <p className="lab-surface-text">
      dirty 상태가 활성화된 에디터 탭입니다.
    </p>
    <div>
      <button
        type="button"
        onClick={() => controller.setViewDirty(viewId, false)}
        className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300"
      >
        저장 완료 처리 (dirty: false)
      </button>
    </div>
  </div>
);

export const BadgeDiagnosticsPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div className="lab-surface-card">
    <span className="lab-surface-badge">Live Badge Target</span>
    <div className="lab-surface-title">Diagnostics Stream</div>
    <p className="lab-surface-text">
      <code>updateView</code> 호출로 배지(<code>badge</code>)가 실시간 갱신되는 진단 패널입니다.
    </p>
  </div>
);
