import React, { useState } from 'react';
import { LineChart, PlusCircle, Terminal } from 'lucide-react';
import type { RedDokiaController, RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

interface DynamicTicketParams {
  symbol: string;
  timeframe: string;
  createdAt: string;
}

function DynamicSpawnerPanel({ controller }: { controller: RedDokiaController }) {
  const [seq, setSeq] = useState(1);
  const [symbol, setSymbol] = useState('BTC/USDT');
  const [timeframe, setTimeframe] = useState('15m');

  const spawnDynamicChart = () => {
    const id = `dyn-chart-${seq}`;
    const nextSeq = seq + 1;
    setSeq(nextSeq);

    controller.registerView<DynamicTicketParams>(
      {
        id,
        title: `${symbol} (${timeframe}) #${seq}`,
        icon: LineChart,
        badge: timeframe,
        params: {
          symbol,
          timeframe,
          createdAt: new Date().toLocaleTimeString()
        },
        render: ({ viewId, params, controller: ctrl }) => (
          <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3.5">
            <LineChart className="w-8 h-8 text-[#00CDD7]" />
            <div className="text-[14px] font-semibold">
              동적 생성 뷰: <code className="text-[#00CDD7]">{viewId}</code>
            </div>
            <div className="rounded-xl bg-[var(--rd-group-header-bg)]/50 border border-[var(--rd-border)] p-3.5 text-[12px] font-mono text-left space-y-1">
              <div>symbol: &quot;{params?.symbol}&quot;</div>
              <div>timeframe: &quot;{params?.timeframe}&quot;</div>
              <div>createdAt: &quot;{params?.createdAt}&quot;</div>
            </div>
            <button
              type="button"
              onClick={() => ctrl.closeView(viewId)}
              className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[#E5534B] hover:bg-[#D0453E] text-white transition-colors"
            >
              이 동적 탭 닫기 (자동 GC 정리)
            </button>
          </div>
        )
      },
      { open: true, targetGroupId: 'group-dynamic-stage' }
    );
  };

  return (
    <div className="p-4 h-full overflow-auto">
      <StepMissionCard
        stepNumber="STEP 11"
        title="런타임 동적 탭 무제한 생성 (registerView & params 주입)"
        atomicFeature="controller.registerView(schema, options)"
        description="초기 views 배열에 없던 새로운 탭(멀티 파일 에디터, 종목별 차트, 다중 터미널 세션 등)을 런타임에 무제한으로 생성할 수 있습니다. params 객체를 통해 각 인스턴스에 고유 데이터를 주입하며, 탭이 닫히면 내부 레지스트리에서도 자동 회수됩니다."
        apiTags={[
          'controller.registerView<TParams>(schema, opts)',
          'ctx.params'
        ]}
        missions={[
          '아래에서 종목(Symbol)과 주기(Timeframe)를 선택하고 [+ 동적 차트 탭 생성]을 여러 번 눌러보세요.',
          '우측 그룹에 새로운 탭 인스턴스가 즉시 추가되고 params 데이터가 렌더링되는지 확인하세요.',
          '생성된 동적 탭을 다른 위치로 분할하거나 닫아보세요.'
        ]}
      >
        <div className="space-y-2.5 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={symbol}
              onChange={e => setSymbol(e.target.value)}
              className="h-8 px-2.5 rounded-[7px] bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)] text-[12px] font-mono text-[var(--rd-text-main)]"
            >
              <option value="BTC/USDT">BTC/USDT</option>
              <option value="NVDA">NVDA</option>
              <option value="ETH/USDT">ETH/USDT</option>
              <option value="AAPL">AAPL</option>
            </select>
            <select
              value={timeframe}
              onChange={e => setTimeframe(e.target.value)}
              className="h-8 px-2.5 rounded-[7px] bg-[var(--rd-group-header-bg)] border border-[var(--rd-border)] text-[12px] font-mono text-[var(--rd-text-main)]"
            >
              <option value="1m">1m</option>
              <option value="15m">15m</option>
              <option value="1h">1h</option>
              <option value="1D">1D</option>
            </select>
            <button
              type="button"
              onClick={spawnDynamicChart}
              className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white flex items-center gap-1.5 transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ 동적 차트 탭 생성 (#{seq})</span>
            </button>
          </div>
        </div>
      </StepMissionCard>
    </div>
  );
}

export const step11Views: RedDokiaViewSchema[] = [
  {
    id: 'dynamic-spawner',
    title: 'Dynamic View Spawner',
    icon: PlusCircle,
    closable: false,
    render: ({ controller }) => <DynamicSpawnerPanel controller={controller} />
  },
  {
    id: 'welcome-stage',
    title: 'Target Stage',
    icon: Terminal,
    render: () => (
      <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3">
        <Terminal className="w-8 h-8 text-[#00CDD7]" />
        <div className="text-[14px] font-semibold">동적 탭 타겟 그룹 (group-dynamic-stage)</div>
        <p className="text-[13px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
          좌측 패널에서 <strong className="text-[var(--rd-text-main)]">[+ 동적 차트 탭 생성]</strong> 버튼을 누르면 이 그룹에 새로운 탭이 실시간으로 추가됩니다.
        </p>
      </div>
    )
  }
];
