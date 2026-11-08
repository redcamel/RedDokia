import React, { useState } from 'react';
import { ExternalLink, Monitor, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const step15Views: RedDokiaViewSchema[] = [
  {
    id: 'popout-guide-main',
    title: 'Multi-Monitor Popout Lab',
    icon: Monitor,
    closable: false,
    render: ({ controller }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 15"
          specBadge="SPEC 15 · window.open Portal"
          title="멀티 모니터 네이티브 OS 브라우저 창 팝아웃 (window.open 포털)"
          atomicFeature="popoutView · Automatic Recall"
          description="브라우저 네이티브 window.open 창으로 뷰를 분리하고 호스트 스타일시트와 테마 변수를 실시간 동기화합니다. 팝아웃 창을 닫으면 자동으로 원래 그리드 슬롯으로 복귀(Recall)합니다."
          apiTags={['popoutView(viewId, rect)', 'Style Sync', 'Auto-Recall']}
          missions={[
            '아래 버튼을 클릭해 우측 패널을 별도 OS 브라우저 창으로 팝아웃해 보세요.',
            '팝아웃 창 내부의 상태 카운터를 증가시킨 뒤 창을 닫아 원래 자리로 자동 복귀되는지 확인해 보세요.'
          ]}
        >
          <button
            type="button"
            onClick={() =>
              controller.popoutView('popout-second-monitor-view', {
                width: 560,
                height: 400
              })
            }
            className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Second Monitor 패널 OS 창으로 팝아웃</span>
          </button>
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
            Multi-Monitor Portal Target · Counter: {counter}
          </div>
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
