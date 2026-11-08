import React from 'react';
import { ExternalLink, MonitorUp, Radio } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export function createStep13Views(
  sharedCount: number,
  onIncrement: () => void
): RedDokiaViewSchema[] {
  return [
    {
      id: 'popout-controller',
      title: 'Multi-Monitor Pop-out Control',
      icon: MonitorUp,
      closable: false,
      render: ({ controller }) => (
        <div className="p-4 h-full overflow-auto">
          <StepMissionCard
            stepNumber="STEP 13"
            title="멀티 모니터 브라우저 네이티브 팝아웃 포털 (popoutView / window.open)"
            atomicFeature="controller.popoutView(viewId, rect)"
            description="단일 브라우저 뷰포트를 넘어 보조 모니터로 패널을 완전히 빼낼 수 있는 네이티브 팝아웃 포털(SPEC 20)입니다. window.open + React createPortal을 통해 부모 창의 CSS 스타일시트와 테마 변수를 자식 창에 실시간 미러링하며, 두 창이 동일한 React 상태를 100% 공유합니다. 자식 브라우저 창을 닫으면 자동으로 메인 그리드에 재도킹됩니다."
            apiTags={[
              'controller.popoutView(id)',
              'PopoutWindowPortal',
              'Auto Re-dock on Close'
            ]}
            missions={[
              '아래 [우측 Telemetry 뷰를 새 브라우저 창으로 팝아웃] 버튼을 클릭하거나 탭을 우클릭해 [새 브라우저 창으로 팝아웃]을 실행해 보세요.',
              '분리된 별도 브라우저 창을 보조 모니터로 옮긴 뒤, 자식 창 내부의 [+1 공유 카운터 증가] 버튼을 눌러 메인 창과 실시간 동기화되는지 확인하세요!',
              '분리된 팝아웃 브라우저 창의 OS 닫기(X) 버튼을 누르면 자동으로 메인 그리드로 안전하게 복귀합니다.'
            ]}
          >
            <div className="space-y-3 pt-1">
              <div className="rounded-xl bg-[var(--rd-group-header-bg)]/50 border border-[var(--rd-border)] p-3.5 flex items-center justify-between gap-3">
                <span className="text-[12.5px] font-mono">
                  메인 창 ↔ 팝아웃 창 실시간 공유 카운터:
                </span>
                <div className="flex items-center gap-2">
                  <span className="h-7 px-2.5 rounded-[6px] bg-[#00CDD7]/15 border border-[#00CDD7]/35 text-[#00CDD7] font-mono tabular-nums font-bold text-[13px] flex items-center">
                    {sharedCount}
                  </span>
                  <button
                    type="button"
                    onClick={onIncrement}
                    className="h-7 px-2.5 rounded-[6px] bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] text-[12px] font-medium transition-colors"
                  >
                    메인 창에서 +1
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    controller.popoutView('popout-telemetry', {
                      width: 560,
                      height: 420
                    })
                  }
                  className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white flex items-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>우측 Telemetry 뷰를 새 브라우저 창으로 팝아웃 (popoutView)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    controller.dockViewToTarget(
                      'popout-telemetry',
                      'group-popout-main',
                      'right'
                    )
                  }
                  className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
                >
                  메인 그리드로 즉시 회수
                </button>
              </div>
            </div>
          </StepMissionCard>
        </div>
      )
    },
    {
      id: 'popout-telemetry',
      title: 'Second Monitor Telemetry (Pop-out Me!)',
      icon: Radio,
      badge: 'POPOUT',
      render: ({ controller }) => (
        <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3.5">
          <Radio className="w-9 h-9 text-[#00CDD7]" />
          <div className="text-[14.5px] font-semibold tabular-nums">
            멀티 모니터 텔레메트리 뷰 (공유 카운터: {sharedCount})
          </div>
          <p className="text-[13px] text-[var(--rd-text-muted)] max-w-sm leading-[1.6]">
            이 패널은 별도 브라우저 창(<code>window.open</code>)으로 팝아웃된 상태에서도 부모 React 트리의 상태를 그대로 공유합니다!
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={onIncrement}
              className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[#57965C] hover:bg-[#4B8550] text-white transition-colors"
            >
              +1 공유 카운터 증가 (부모 창과 즉시 동기화)
            </button>
            <button
              type="button"
              onClick={() =>
                controller.popoutView('popout-telemetry', {
                  width: 560,
                  height: 420
                })
              }
              className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>새 브라우저 창으로 분리</span>
            </button>
          </div>
        </div>
      )
    }
  ];
}
