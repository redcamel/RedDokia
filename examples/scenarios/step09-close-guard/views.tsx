import React from 'react';
import { FileCheck, ShieldAlert } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step09Views: RedDokiaViewSchema[] = [
  {
    id: 'unsaved-doc',
    title: 'unsaved-config.json (미저장 보호됨)',
    icon: ShieldAlert,
    dirty: true,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 09"
          title="비동기 탭 닫기 인터셉터 (onBeforeCloseView: Promise<boolean>)"
          atomicFeature="onBeforeCloseView"
          description="사용자가 탭의 X 버튼을 클릭하거나 Ctrl+W 단축키, 우클릭 [탭 닫기]를 실행할 때 엔진이 즉시 탭을 닫지 않고 onBeforeCloseView(viewId) 콜백을 먼저 호출합니다. false 또는 Promise<false>를 반환하면 닫기가 안전하게 취소됩니다."
          apiTags={[
            'onBeforeCloseView?: (id) => boolean | Promise<boolean>',
            'controller.closeView(id)'
          ]}
          missions={[
            '상단 탭 바에서 이 탭(unsaved-config.json)의 X 버튼을 눌러보세요 -> 즉시 닫히지 않고 저장 확인 모달이 뜹니다!',
            '모달에서 [취소]를 누르면 탭이 그대로 유지되고, [저장하지 않고 닫기]를 누르면 비로소 탭이 닫힙니다.',
            '반면 옆의 clean-notes.md 탭은 dirty가 아니므로 확인 없이 즉시 닫힙니다.'
          ]}
        >
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => controller.closeView('unsaved-doc')}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#E5534B] hover:bg-[#D0453E] text-white transition-colors"
            >
              unsaved-config.json 닫기 시도 (가드 모달 호출)
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
            >
              닫힌 탭 모두 복원
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'clean-doc',
    title: 'clean-notes.md (즉시 닫힘)',
    icon: FileCheck,
    dirty: false,
    render: ({ controller }) => (
      <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3.5">
        <FileCheck className="w-8 h-8 text-[#57965C]" />
        <div className="text-[14px] font-semibold">clean-notes.md (저장된 일반 탭)</div>
        <p className="text-[13px] text-[var(--rd-text-muted)] max-w-sm leading-[1.6]">
          이 탭은 미저장 변경사항이 없으므로 <code>onBeforeCloseView</code>가 즉시 <code>true</code>를 반환해 모달 없이 바로 닫힙니다.
        </p>
        <button
          type="button"
          onClick={() => controller.closeView('clean-doc')}
          className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
        >
          이 탭 즉시 닫기
        </button>
      </div>
    )
  }
];
