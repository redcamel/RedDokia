import React from 'react';
import { Activity, Code2, Sparkles, Terminal } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step07Views: RedDokiaViewSchema[] = [
  {
    id: 'custom-tab-guide',
    title: 'Custom renderTab & Slots',
    icon: Sparkles,
    badge: 'READY',
    closable: false,
    renamable: true,
    render: () => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 07"
          specBadge="SPEC 18 · 19 · 33"
          title="커스텀 탭 렌더러(renderTab) · 그룹 헤더 액션 슬롯 · 우클릭 메뉴 확장"
          atomicFeature="renderTab · renderGroupHeaderActions · getTabContextMenuItems"
          description="renderTab 콜백은 기본 탭 노드(defaultTab, 드래그·닫기·인라인 이름 변경·접근성 내장)를 인자로 전달하므로, 기능을 깨뜨리지 않고 상태 LED나 하단 액센트 바를 손쉽게 래핑할 수 있습니다."
          apiTags={[
            'renderTab({ defaultTab, isActive, ... })',
            'renderGroupHeaderActions',
            'getTabContextMenuItems'
          ]}
          missions={[
            '상단 탭 좌측에 renderTab으로 주입된 에메랄드 상태 LED 점과 활성 탭 하단의 시안(Cyan) 네온 바를 확인해 보세요.',
            '각 그룹 헤더 우측 끝에 주입된 "+ Quick Task" 및 "Clear" 커스텀 액션 버튼을 클릭해 보세요.',
            '아무 탭이나 마우스 우클릭하여 컨텍스트 메뉴 하단에 추가된 커스텀 액션을 실행해 보세요.'
          ]}
        />
      </div>
    )
  },
  {
    id: 'custom-build-pipeline',
    title: 'CI_Pipeline_Runner.yml',
    icon: Terminal,
    badge: 'PASS',
    renamable: true,
    render: () => (
      <div className="p-4 font-mono text-[12.5px] text-emerald-400 space-y-2">
        <div>✓ Step 1: Zero-Allocation Solver Check — Passed (0.04ms)</div>
        <div>✓ Step 2: 5-Zone Dock Compass HUD — Passed</div>
        <div>✓ Step 3: Slide-Over Drawer 120fps Resize — Passed</div>
      </div>
    )
  },
  {
    id: 'custom-metrics-panel',
    title: 'Live Diagnostics',
    icon: Activity,
    badge: 'LIVE',
    render: () => (
      <div className="p-4 text-[12.5px] text-[var(--rd-text-muted)] leading-[1.65]">
        우측 상단 그룹 헤더의 커스텀 버튼 슬롯(<code>renderGroupHeaderActions</code>)을 통해 그룹별 전용 도구 모음을 자유롭게 배치할 수 있습니다.
      </div>
    )
  }
];
