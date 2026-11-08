import React from 'react';
import { FileCode2, ListPlus, Sliders, Terminal } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export function createStep14Views(actionLogs: string[]): RedDokiaViewSchema[] {
  return [
    {
      id: 'ext-editor-1',
      title: 'controller.ts (우클릭 테스트)',
      icon: Sliders,
      closable: false,
      render: () => (
        <div className="p-4 h-full overflow-auto">
          <StepMissionCard
            stepNumber="STEP 14"
            title="그룹 헤더 우측 액션 슬롯 & 탭 우클릭 메뉴 확장"
            atomicFeature="renderGroupHeaderActions · getExtraTabContextMenuItems"
            description="각 그룹 탭 바의 우측 여백에 호스트 앱 전용 버튼(새로고침, 우측 분할, 필터 등)을 주입할 수 있고, 탭 우클릭 시 열리는 기본 컨텍스트 메뉴 하단에 커스텀 메뉴 항목을 손쉽게 추가할 수 있습니다."
            apiTags={[
              'renderGroupHeaderActions(ctx)',
              'getExtraTabContextMenuItems(ctx)'
            ]}
            missions={[
              '이 그룹의 상단 탭 바 맨 오른쪽에 주입된 [Refresh], [Split Right] 커스텀 액션 버튼을 클릭해 보세요.',
              '상단 탭(controller.ts 또는 service.ts)에 마우스 우클릭을 하여 하단에 추가된 [Copy Virtual File Path], [Run Unit Test] 커스텀 메뉴를 실행해 보세요.',
              '우측 Action Event Log 패널에 실행 기록이 실시간으로 찍히는지 확인하세요.'
            ]}
          />
        </div>
      )
    },
    {
      id: 'ext-editor-2',
      title: 'service.ts (우클릭 테스트)',
      icon: FileCode2,
      render: () => (
        <div className="p-5 text-[13px] space-y-2">
          <div className="font-mono font-semibold text-[#00CDD7]">service.ts</div>
          <p className="text-[var(--rd-text-muted)] leading-[1.6]">
            이 탭을 우클릭하여 호스트 앱이 주입한 커스텀 메뉴 항목들을 실행해 보세요.
          </p>
        </div>
      )
    },
    {
      id: 'ext-log',
      title: 'Action Event Log',
      icon: Terminal,
      closable: false,
      render: () => (
        <div className="p-4 h-full overflow-auto space-y-2.5 font-mono text-[12px]">
          <div className="flex items-center gap-1.5 text-[#00CDD7] font-semibold">
            <ListPlus className="w-4 h-4" />
            <span>Header Slot & Context Menu 실행 로그</span>
          </div>
          <div className="rounded-xl bg-[var(--rd-group-header-bg)]/50 border border-[var(--rd-border)] p-3.5 space-y-1.5">
            {actionLogs.map((log, i) => (
              <div key={i} className="text-[11.5px] text-[var(--rd-text-main)] leading-[1.55]">
                {log}
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];
}
