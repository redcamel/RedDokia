import React from 'react';
import { AlertCircle, ShieldAlert } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step10Views: RedDokiaViewSchema[] = [
  {
    id: 'guard-guide-tab',
    title: 'Async Close Guard Lab',
    icon: ShieldAlert,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 10"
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
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => controller.closeView('guard-unsaved-shader')}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-300"
            >
              Unsaved_Scene.json 닫기 시도 (Close Guard 테스트)
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)]"
            >
              탭 다시 열기 (Reset)
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'guard-unsaved-shader',
    title: 'Unsaved_Scene.json',
    icon: AlertCircle,
    dirty: true,
    badge: 'UNSAVED',
    render: ({ viewId, controller }) => (
      <div className="p-4 space-y-3 text-[13px]">
        <div className="font-mono font-semibold text-amber-400">
          ● 미저장 문서 (dirty: true)
        </div>
        <button
          type="button"
          onClick={() => controller.closeView(viewId)}
          className="h-7 px-3 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[12px]"
        >
          이 탭 닫기 요청
        </button>
      </div>
    )
  }
];
