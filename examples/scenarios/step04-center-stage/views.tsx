import React from 'react';
import { FileCode2, FileText, ShieldCheck, Trash2 } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step04Views: RedDokiaViewSchema[] = [
  {
    id: 'doc-main',
    title: 'main.ts (CenterStage 문서 1)',
    icon: ShieldCheck,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 04"
          title="보호된 메인 작업 영역 (centerStage: true 불변성)"
          atomicFeature="centerStage: true"
          description="일반 도킹 라이브러리에서 모든 탭을 닫으면 루트 그리드가 통째로 증발하는 치명적 UX 결함이 발생합니다. RedDokia는 centerStage: true로 지정된 메인 영역은 모든 탭을 닫아도 절대 파괴되지 않고 VS Code 스타일의 빈 에디터 홀더를 유지합니다."
          apiTags={['centerStage: true', "emptyBehavior: 'keep' | 'prune'"]}
          missions={[
            '먼저 우측 보조 그룹(Aux Preview)의 X 버튼을 눌러 닫아보세요 -> 일반 그룹은 즉시 정리(prune)되어 메인 영역이 100% 넓어집니다.',
            '이제 이 그룹의 탭 2개(main.ts, readme.md)도 모두 X 버튼으로 닫아보세요 -> 레이아웃이 무너지지 않고 보호된 빈 홀더가 유지됩니다!',
            '상단 컨트롤 바에서 [main.ts 다시 열기]를 누르면 언제든 보호된 CenterStage로 복구됩니다.'
          ]}
        >
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                controller.closeView('doc-main');
                controller.closeView('doc-sub');
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E5534B] hover:bg-[#D0453E] text-white flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>CenterStage 탭 2개 모두 닫아보기</span>
            </button>
            <button
              type="button"
              onClick={() => controller.closeView('aux-preview')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 border border-white/15"
            >
              우측 보조 탭 닫기 (그룹 자동 회수 확인)
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'doc-sub',
    title: 'readme.md (CenterStage 문서 2)',
    icon: FileText,
    render: ({ controller }) => (
      <div className="p-5 h-full flex flex-col items-center justify-center text-center space-y-3">
        <FileText className="w-8 h-8 text-[#00CDD7]" />
        <div className="text-sm font-bold">readme.md — 두 번째 문서 탭</div>
        <p className="text-xs opacity-75 max-w-sm">
          이 탭과 <code>main.ts</code>를 모두 닫아도 이 그룹은 <code>centerStage: true</code>로 보호되어 사라지지 않습니다.
        </p>
        <button
          type="button"
          onClick={() => controller.closeView('doc-sub')}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E5534B] text-white"
        >
          이 탭 닫기
        </button>
      </div>
    )
  },
  {
    id: 'aux-preview',
    title: 'Aux Preview (일반 그룹 · prune)',
    icon: FileCode2,
    render: ({ controller }) => (
      <div className="p-4 h-full flex flex-col justify-center items-center text-center space-y-3">
        <div className="px-2 py-0.5 rounded bg-[#E5A00D]/20 text-[#E5A00D] text-[10px] font-mono">
          emptyBehavior: &apos;prune&apos; (일반 보조 그룹)
        </div>
        <p className="text-xs opacity-75 leading-relaxed">
          이 그룹은 <code>centerStage</code>가 아니므로, 마지막 탭인 이 뷰를 닫는 순간 그룹 슬롯이 즉시 회수되어 좌측 메인 영역이 확장됩니다.
        </p>
        <button
          type="button"
          onClick={() => controller.closeView('aux-preview')}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/15 border border-white/15"
        >
          이 보조 탭 닫고 그룹 회수(Prune) 확인
        </button>
      </div>
    )
  }
];
