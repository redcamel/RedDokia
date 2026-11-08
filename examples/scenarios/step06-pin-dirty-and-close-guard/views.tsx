import React from 'react';
import { AlertCircle, FileCode2, Lock, Pin, ShieldAlert } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step06Views: RedDokiaViewSchema[] = [
  {
    id: 'guard-pinned-dashboard',
    title: 'Pinned Control Hub',
    icon: Lock,
    pinned: true,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 06"
          specBadge="SPEC 09 · 10 · 11 · 26"
          title="고정 탭(pinned) · 미저장 배지(dirty) · 탭 휠 스크롤 · 비동기 닫기 가드"
          atomicFeature="pinned · dirty · badge · onBeforeCloseView"
          description="고정 탭(pinned: true)은 좌측에 격리되어 실수로 닫히지 않도록 보호됩니다. 또한 dirty: true 상태인 탭을 닫으려 할 때 onBeforeCloseView 비동기 인터셉터가 호출되어 사용자 확인 전까지 탭 종료를 안전하게 보류합니다."
          apiTags={[
            'pinned: true',
            'togglePinView(id)',
            'setViewDirty(id, bool)',
            'onBeforeCloseView -> Promise<boolean>'
          ]}
          missions={[
            '우측의 "Unsaved_Config.json (●)" 탭의 닫기(×) 버튼을 눌러 비동기 저장 확인 모달이 탭 닫기를 가로채는지 확인해 보세요.',
            '탭바에 마우스 커서를 올리고 마우스 휠을 위/아래로 굴려 부드러운 가로 탭 스크롤과 좌/우 그라데이션 마스크(SPEC 26)를 확인해 보세요.',
            '아래 버튼으로 탭의 고정(Pin) 상태와 미저장(dirty)/배지(badge) 메타데이터를 실시간 패치해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => controller.togglePinView('guard-unsaved-shader')}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <Pin className="w-3.5 h-3.5" />
              <span>Unsaved 탭 Pin 토글</span>
            </button>
            <button
              type="button"
              onClick={() =>
                controller.updateViewMetadata('guard-unsaved-shader', {
                  dirty: true,
                  badge: 'MODIFIED'
                })
              }
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-300 transition-colors"
            >
              Unsaved 탭 dirty + 배지 활성화
            </button>
            <button
              type="button"
              onClick={() => controller.closeView('guard-unsaved-shader')}
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/40 text-rose-300 flex items-center gap-1.5 transition-colors"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Unsaved 탭 닫기 시도 (Close Guard 발동)</span>
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'guard-unsaved-shader',
    title: 'Unsaved_Config.json',
    icon: AlertCircle,
    dirty: true,
    badge: 'UNSAVED',
    render: ({ viewId, controller }) => (
      <div className="p-4 space-y-3 text-[13px]">
        <div className="font-mono font-semibold text-amber-400">
          ● 미저장 변경사항이 존재하는 문서 (dirty: true)
        </div>
        <p className="text-[var(--rd-text-muted)] leading-[1.65]">
          이 탭의 닫기(×) 버튼을 클릭하면 <code>onBeforeCloseView</code> 비동기 가드가 작동하여 저장 여부를 묻는 커스텀 모달을 표시합니다.
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => controller.setViewDirty(viewId, false)}
            className="h-7 px-3 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[12px]"
          >
            저장 완료 처리 (dirty 해제)
          </button>
          <button
            type="button"
            onClick={() => controller.closeView(viewId)}
            className="h-7 px-3 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[12px]"
          >
            탭 닫기 요청
          </button>
        </div>
      </div>
    )
  },
  {
    id: 'guard-overflow-1',
    title: 'Module_Renderer_Core.ts',
    icon: FileCode2,
    badge: 'TS',
    render: () => <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">오버플로우 휠 스크롤 테스트용 탭 #1</div>
  },
  {
    id: 'guard-overflow-2',
    title: 'Module_Geometry_Solver.ts',
    icon: FileCode2,
    badge: 'TS',
    render: () => <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">오버플로우 휠 스크롤 테스트용 탭 #2</div>
  },
  {
    id: 'guard-overflow-3',
    title: 'Module_Shadow_Cascades.wgsl',
    icon: FileCode2,
    badge: 'WGSL',
    render: () => <div className="p-4 text-[13px] text-[var(--rd-text-muted)]">오버플로우 휠 스크롤 테스트용 탭 #3</div>
  }
];
