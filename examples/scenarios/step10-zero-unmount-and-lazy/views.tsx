import React, { useEffect, useState } from 'react';
import { Activity, Cpu, Flame, Hourglass } from 'lucide-react';
import type { RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

export interface LifecycleRecord {
  mounted: boolean;
  mountCount: number;
  unmountCount: number;
}

function useTrackLifecycle(
  viewId: string,
  onUpdate: (viewId: string, mounted: boolean) => void
) {
  useEffect(() => {
    onUpdate(viewId, true);
    return () => {
      onUpdate(viewId, false);
    };
  }, [viewId, onUpdate]);
}

function KeepAliveStopwatchView({
  onUpdate
}: {
  onUpdate: (viewId: string, mounted: boolean) => void;
}) {
  useTrackLifecycle('canvas-keepalive', onUpdate);
  const [ticks, setTicks] = useState(0);
  const [inputNote, setInputNote] = useState('이 입력값과 타이머는 분할·플로팅 이동 시에도 절대 초기화되지 않습니다!');

  useEffect(() => {
    const id = window.setInterval(() => {
      setTicks(t => t + 1);
    }, 100);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="p-4 h-full overflow-auto space-y-3">
      <StepMissionCard
        stepNumber="STEP 10"
        title="Zero-Unmount 평면 뷰 포털 & Smart Lazy Mount (SPEC 12)"
        atomicFeature="Zero-Unmount Portal & eagerMount"
        description="RedDokia는 모든 열린 뷰를 최하단 단일 평면 포털에 고정 렌더링하고 좌표만 투영합니다. 따라서 탭을 다른 그룹으로 분할하거나 플로팅 창으로 빼내도 컴포넌트가 절대 언마운트되지 않습니다(Mount Count = 1). 또한 미방문 비활성 탭(Lazy Tab)은 최초 클릭 전까지 마운트를 지연시켜 부팅 속도를 극대화합니다."
        apiTags={['Zero-Unmount Portal', 'eagerMount?: boolean', 'Unmount on Close']}
        missions={[
          '우측 Lifecycle Matrix에서 Lazy Background Tab의 초기 상태가 [Unmounted (Lazy)] (마운트 0회)인지 확인하세요.',
          '상단 탭 바에서 [Lazy Background Tab]을 한 번 클릭해 보세요 -> 즉시 마운트되며 이후 Keep-Alive로 유지됩니다!',
          '이 탭(Keep-Alive Canvas)을 드래그해 아래쪽으로 분할하거나 플로팅 창으로 띄워도 타이머와 Mount Count(1회)가 전혀 리셋되지 않음을 확인하세요!'
        ]}
      >
        <div className="rounded-xl bg-[var(--rd-group-header-bg)]/50 border border-[var(--rd-border)] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-mono text-[#00CDD7] font-semibold">
              실시간 가동 타이머 (Zero-Unmount 증명)
            </span>
            <span className="h-6 px-2.5 rounded-[5px] bg-emerald-500/15 border border-emerald-500/35 text-[11.5px] font-mono tabular-nums font-semibold text-emerald-300 flex items-center">
              {(ticks / 10).toFixed(1)}s 연속 실행 중
            </span>
          </div>
          <input
            type="text"
            value={inputNote}
            onChange={e => setInputNote(e.target.value)}
            className="w-full h-8 rounded-[6px] bg-black/35 border border-[var(--rd-border)] px-3 text-[12.5px] font-mono focus:outline-none focus:border-[#3574F0]"
          />
        </div>
      </StepMissionCard>
    </div>
  );
}

function LazyTabView({
  onUpdate
}: {
  onUpdate: (viewId: string, mounted: boolean) => void;
}) {
  useTrackLifecycle('lazy-tab', onUpdate);
  return (
    <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3">
      <Hourglass className="w-8 h-8 text-[#00CDD7]" />
      <div className="text-[14px] font-semibold">Lazy Background Tab (방금 최초 마운트됨!)</div>
      <p className="text-[13px] text-[var(--rd-text-muted)] max-w-sm leading-[1.6]">
        이 탭은 초기 부팅 시 비활성 상태였기 때문에 마운트되지 않고 대기하다가, 방금 탭을 클릭한 순간 최초 마운트되었습니다. 이제부터는 다른 탭으로 전환해도 <strong className="text-[var(--rd-text-main)]">Keep-Alive</strong>로 보존됩니다.
      </p>
    </div>
  );
}

function EagerTabView({
  onUpdate
}: {
  onUpdate: (viewId: string, mounted: boolean) => void;
}) {
  useTrackLifecycle('eager-tab', onUpdate);
  return (
    <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3">
      <Flame className="w-8 h-8 text-[#E5A00D]" />
      <div className="text-[14px] font-semibold">Eager Background Tab (eagerMount: true)</div>
      <p className="text-[13px] text-[var(--rd-text-muted)] max-w-sm leading-[1.6]">
        이 탭은 <code>eagerMount: true</code>가 설정되어 있어, 초기 부팅 시 비활성 탭이었음에도 즉시 백그라운드에서 마운트되었습니다(백그라운드 WebSocket/로그 수집용).
      </p>
    </div>
  );
}

export function createStep10Views(
  records: Record<string, LifecycleRecord>,
  onUpdate: (viewId: string, mounted: boolean) => void
): RedDokiaViewSchema[] {
  const rows = [
    { id: 'canvas-keepalive', label: 'Keep-Alive Canvas (초기 활성 탭)', mode: 'Active at Boot' },
    { id: 'lazy-tab', label: 'Lazy Background Tab (기본 지연 마운트)', mode: 'Lazy (Default)' },
    { id: 'eager-tab', label: 'Eager Background Tab (eagerMount: true)', mode: 'eagerMount: true' }
  ];

  return [
    {
      id: 'canvas-keepalive',
      title: '1. Keep-Alive Canvas',
      icon: Activity,
      closable: false,
      render: () => <KeepAliveStopwatchView onUpdate={onUpdate} />
    },
    {
      id: 'lazy-tab',
      title: '2. Lazy Background Tab',
      icon: Hourglass,
      render: () => <LazyTabView onUpdate={onUpdate} />
    },
    {
      id: 'eager-tab',
      title: '3. Eager Tab (eagerMount)',
      icon: Flame,
      eagerMount: true,
      render: () => <EagerTabView onUpdate={onUpdate} />
    },
    {
      id: 'lifecycle-monitor',
      title: 'Live Lifecycle Matrix (실시간 증명)',
      icon: Cpu,
      closable: false,
      render: ({ controller }) => (
        <div className="p-4 h-full overflow-auto space-y-3.5">
          <div className="text-[13.5px] font-semibold flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#00CDD7]" />
            <span>실시간 뷰 마운트 상태 매트릭스 (SPEC 12 증명)</span>
          </div>

          <div className="rounded-xl border border-[var(--rd-border)] overflow-hidden bg-[var(--rd-group-header-bg)]/35">
            <table className="w-full text-left text-[12px] font-mono">
              <thead className="bg-[var(--rd-group-header-bg)] border-b border-[var(--rd-border)] text-[var(--rd-text-muted)] text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="px-3 py-2.5">View</th>
                  <th className="px-3 py-2.5">정책</th>
                  <th className="px-3 py-2.5">현재 상태</th>
                  <th className="px-3 py-2.5 text-right">Mounts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--rd-border)]/50">
                {rows.map(r => {
                  const rec = records[r.id] || {
                    mounted: false,
                    mountCount: 0,
                    unmountCount: 0
                  };
                  return (
                    <tr key={r.id}>
                      <td className="px-3 py-2.5 font-sans text-[12.5px] font-medium">{r.label}</td>
                      <td className="px-3 py-2.5 text-[#00CDD7]">{r.mode}</td>
                      <td className="px-3 py-2.5">
                        {rec.mounted ? (
                          <span className="px-2 py-0.5 rounded-[5px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold">
                            Mounted (Keep-Alive)
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-[5px] bg-white/8 text-[var(--rd-text-muted)] text-[11px]">
                            Unmounted ({rec.mountCount === 0 ? 'Lazy' : 'Closed'})
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-right font-semibold tabular-nums">{rec.mountCount}회</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => controller.floatView('canvas-keepalive', { x: 160, y: 120, width: 460, height: 320 })}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white transition-colors"
            >
              Keep-Alive 탭을 플로팅 창으로 분리 (Mounts=1 유지 확인!)
            </button>
            <button
              type="button"
              onClick={() => controller.openView('lazy-tab')}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
            >
              Lazy 탭 활성화 (최초 마운트 트리거)
            </button>
          </div>
        </div>
      )
    }
  ];
}
