import React, { useState } from 'react';
import { Activity, Download, Upload } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export interface ResizeSnapshotBridge {
  lastResizeTextRef: React.RefObject<HTMLSpanElement | null>;
}

export function createStep20Views(
  bridge: ResizeSnapshotBridge
): RedDokiaViewSchema[] {
  return [
    {
      id: 'resize-snapshot-guide',
      title: '120fps Resize · A11y · Snapshot JSON',
      icon: Activity,
      closable: false,
      render: ({ controller }) => {
        const [jsonBuffer, setJsonBuffer] = useState('');
        const [statusMsg, setStatusMsg] = useState('');

        return (
          <div className="p-4 h-full overflow-auto">
            <StepMissionCard
              stepNumber="STEP 20"
              specBadge="SPEC 22 · 23 · Resize & Snapshot"
              title="120fps onViewResize 스트림 · WAI-ARIA 키보드 접근성 · JSON 스냅샷"
              atomicFeature="onViewResize · Keyboard Sash A11y · exportLayoutJson"
              description="Sash 드래그 중 React 리렌더링 없이 120fps로 onViewResize 콜백을 브로드캐스트합니다. 또한 분할선은 WAI-ARIA separator 표준 키보드 조작을 지원하며, exportLayoutJson / importLayoutJson으로 전체 레이아웃을 직렬화 및 복원할 수 있습니다."
              apiTags={[
                'onViewResize(event)',
                'ArrowKeys / Enter on Sash',
                'exportLayoutJson()',
                'importLayoutJson(json)'
              ]}
              missions={[
                '중앙 분할선(Sash)을 드래그하거나 클릭 후 화살표 키(←/→)를 눌러 우측 120fps onViewResize 텔레메트리를 확인해 보세요.',
                '"Export JSON" 버튼으로 현재 레이아웃 JSON을 추출한 뒤, 패널 크기를 바꾸고 "Import JSON"을 눌러 복원해 보세요.'
              ]}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const json = controller.exportLayoutJson();
                      setJsonBuffer(json);
                      setStatusMsg('✓ 현재 레이아웃 JSON 직렬화 완료');
                    }}
                    className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/35 text-[#00CDD7] flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export JSON</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!jsonBuffer.trim()) {
                        setStatusMsg('먼저 Export JSON을 눌러주세요.');
                        return;
                      }
                      const ok = controller.importLayoutJson(jsonBuffer);
                      setStatusMsg(ok ? '✓ JSON 스냅샷 복원 성공' : '✗ 유효하지 않은 JSON');
                    }}
                    className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/40 text-emerald-300 flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Import JSON</span>
                  </button>
                  {statusMsg && (
                    <span className="text-[11.5px] font-mono text-[#00CDD7]">
                      {statusMsg}
                    </span>
                  )}
                </div>

                {jsonBuffer && (
                  <textarea
                    value={jsonBuffer}
                    onChange={e => setJsonBuffer(e.target.value)}
                    rows={5}
                    className="w-full p-2.5 rounded-lg bg-[#0B0D12] border border-[var(--rd-border)] font-mono text-[11px] text-[#D2D8E4]"
                  />
                )}
              </div>
            </StepMissionCard>
          </div>
        );
      }
    },
    {
      id: 'resize-telemetry-view',
      title: '120fps onViewResize Probe',
      icon: Activity,
      badge: '120FPS',
      render: () => (
        <div className="p-4 space-y-3 text-[12.5px]">
          <div className="font-mono font-semibold text-[#00CDD7]">
            Zero-React-ReRender onViewResize Stream
          </div>
          <div className="p-3 rounded-lg bg-[#0B0D12] border border-[var(--rd-border)] font-mono text-[12px] text-emerald-400">
            <span ref={bridge.lastResizeTextRef}>
              분할선(Sash)을 드래그하면 이곳에 120fps 픽셀 크기가 실시간 기록됩니다.
            </span>
          </div>
        </div>
      )
    }
  ];
}
