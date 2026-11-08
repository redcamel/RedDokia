import React, { useState } from 'react';
import { ExternalLink, Monitor, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step10Views: RedDokiaViewSchema[] = [
  {
    id: 'popout-guide-main',
    title: 'Multi-Monitor Popout Lab',
    icon: Monitor,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 10"
          specBadge="SPEC 15 · window.open Portal"
          title="멀티 모니터 네이티브 OS 팝아웃 (window.open React Portal)"
          atomicFeature="popoutView · recallPopoutWindow"
          description="브라우저 네이티브 window.open 창을 생성하고 호스트 문서의 모든 스타일시트(<style>, <link>)와 테마 속성(data-reddokia-theme)을 실시간 미러링합니다. 팝아웃된 뷰는 세컨드 모니터로 자유롭게 이동할 수 있으며, 창을 닫으면 자동으로 원래 그리드 슬롯으로 환원(Recall)됩니다."
          apiTags={[
            'popoutView(viewId, rect)',
            'recallPopoutWindow(id)',
            'MutationObserver Style Sync'
          ]}
          missions={[
            '아래 "Second Monitor 패널 OS 창으로 팝아웃" 버튼(또는 우측 그룹 헤더의 팝아웃 아이콘)을 클릭해 별도 브라우저 창으로 분리해 보세요.',
            '팝아웃된 창 내부의 카운터 버튼을 클릭해 React 상태가 끊김 없이 동작하는지 확인한 뒤, 팝아웃 창을 닫아 원래 자리로 자동 복귀되는지 확인해 보세요.'
          ]}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                controller.popoutView('popout-second-monitor-view', {
                  x: 140,
                  y: 120,
                  width: 560,
                  height: 400
                })
              }
              className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Second Monitor 패널 OS 창으로 팝아웃 (popoutView)</span>
            </button>
          </div>
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'popout-second-monitor-view',
    title: 'Second Monitor Telemetry',
    icon: Sparkles,
    badge: 'POPOUT',
    render: ({ viewId, controller }) => {
      const [counter, setCounter] = useState(1);
      return (
        <div className="p-4 space-y-3 text-[13px]">
          <div className="font-mono font-semibold text-[#00CDD7]">
            Multi-Monitor Portal Target · State Counter: {counter}
          </div>
          <p className="text-[var(--rd-text-muted)] leading-[1.6]">
            이 패널은 별도 OS 브라우저 창(<code>window.open</code>)으로 팝아웃된 상태에서도 동일한 React 트리와 상태를 공유합니다.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCounter(c => c + 1)}
              className="h-7 px-3 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[12px]"
            >
              상태 카운터 +1 ({counter})
            </button>
            <button
              type="button"
              onClick={() =>
                controller.popoutView(viewId, {
                  x: 160,
                  y: 120,
                  width: 540,
                  height: 380
                })
              }
              className="h-7 px-3 rounded bg-[#3574F0]/20 border border-[#3574F0]/40 text-[#70A7FF] text-[12px]"
            >
              네이티브 창으로 팝아웃
            </button>
          </div>
        </div>
      );
    }
  }
];
