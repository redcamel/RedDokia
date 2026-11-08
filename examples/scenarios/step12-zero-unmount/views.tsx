import React, { useEffect, useState } from 'react';
import { Clock, Cpu, Layers, Zap } from 'lucide-react';
import type { RedDokiaController, RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

let statefulMountCounter = 0;
let lazyTabMountedAt: string | null = null;
let eagerTabMountedAt: string | null = null;

const StatefulKeepAliveLab: React.FC<{ controller: RedDokiaController }> = ({
  controller
}) => {
  const [mountCount] = useState(() => ++statefulMountCounter);
  const [ticks, setTicks] = useState(0);
  const [note, setNote] = useState('탭을 분할하거나 플로팅으로 옮겨도 이 텍스트와 타이머는 절대 초기화되지 않습니다!');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTicks(t => t + 1);
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="p-4 h-full overflow-auto">
      <StepMissionCard
        stepNumber="STEP 12"
        specBadge="SPEC 12 · Zero-Unmount Portal"
        title="Zero-Unmount 포털 Keep-Alive & Smart Lazy Mount (eagerMount)"
        atomicFeature="Zero-Unmount Keep-Alive · eagerMount"
        description="모든 뷰는 영구 React Portal Host에서 단 한 번만 마운트되며, 탭을 다른 그룹으로 옮기거나 분할하거나 플로팅 창으로 떼어내도 DOM 언마운트가 0회 발생합니다."
        apiTags={[
          'DOM Unmount = 0',
          'Lazy Mount (Default)',
          'eagerMount: true'
        ]}
        telemetry={
          <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] font-mono">
            <span className="text-emerald-400 font-semibold">
              ● Mount Count: #{mountCount} (언마운트 0회)
            </span>
            <span className="text-[#00CDD7] tabular-nums">
              Live Timer: {(ticks * 0.1).toFixed(1)}s
            </span>
            <span className="text-[#70A7FF]">
              Eager: {eagerTabMountedAt ?? 'Pending'} · Lazy: {lazyTabMountedAt ?? 'Not Yet'}
            </span>
          </div>
        }
        missions={[
          '아래 입력창에 텍스트를 입력한 뒤, 탭을 우측 그룹으로 드래그하거나 플로팅 창으로 분리해 상태가 100% 유지되는지 확인해 보세요.',
          '상단의 "Lazy Deferred Tab"을 클릭해 최초 활성화 시점에만 마운트되는지 확인해 보세요.'
        ]}
      >
        <div className="space-y-2.5">
          <input
            type="text"
            value={note}
            onChange={e => setNote(e.target.value)}
            className="w-full h-8 px-3 rounded-[6px] bg-[#0B0D12] border border-[var(--rd-border)] text-[12.5px] text-[var(--rd-text-main)]"
          />
          <button
            type="button"
            onClick={() =>
              controller.floatView('keepalive-stateful-canvas', {
                left: 180,
                top: 110,
                width: 520,
                height: 360
              })
            }
            className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white"
          >
            플로팅 창으로 분리 (Zero-Unmount 확인)
          </button>
        </div>
      </StepMissionCard>
    </div>
  );
};

const LazyMountProbe: React.FC = () => {
  const [mountedTime] = useState(() => {
    lazyTabMountedAt = new Date().toLocaleTimeString();
    return lazyTabMountedAt;
  });
  return (
    <div className="p-4 space-y-2 text-[13px]">
      <div className="font-mono font-semibold text-[#00CDD7]">
        Smart Lazy Mount 완료 시각: {mountedTime}
      </div>
      <p className="text-[var(--rd-text-muted)]">
        최초 클릭 순간에 마운트되었으며 이후 영구 Keep-Alive 됩니다.
      </p>
    </div>
  );
};

const EagerMountProbe: React.FC = () => {
  const [mountedTime] = useState(() => {
    eagerTabMountedAt = new Date().toLocaleTimeString();
    return eagerTabMountedAt;
  });
  return (
    <div className="p-4 space-y-2 text-[13px]">
      <div className="font-mono font-semibold text-emerald-400">
        Eager Mount (eagerMount: true) 완료 시각: {mountedTime}
      </div>
      <p className="text-[var(--rd-text-muted)]">
        비활성 탭 상태에서도 부팅 즉시 백그라운드 마운트되었습니다.
      </p>
    </div>
  );
};

export const step12Views: RedDokiaViewSchema[] = [
  {
    id: 'keepalive-stateful-canvas',
    title: 'Stateful Keep-Alive Lab',
    icon: Cpu,
    closable: false,
    render: ({ controller }) => <StatefulKeepAliveLab controller={controller} />
  },
  {
    id: 'lazy-deferred-tab',
    title: 'Lazy Deferred Tab',
    icon: Clock,
    badge: 'LAZY',
    render: () => <LazyMountProbe />
  },
  {
    id: 'eager-background-tab',
    title: 'Eager Background Worker',
    icon: Zap,
    badge: 'EAGER',
    eagerMount: true,
    render: () => <EagerMountProbe />
  },
  {
    id: 'portal-drop-receiver',
    title: 'Drop Receiver Group',
    icon: Layers,
    render: () => (
      <div className="p-4 text-[12.5px] text-[var(--rd-text-muted)]">
        좌측 탭을 이곳으로 드래그해 옮겨도 언마운트가 발생하지 않습니다.
      </div>
    )
  }
];
