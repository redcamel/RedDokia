import React, { useState } from 'react';
import { Download, Gauge, Keyboard, Upload } from 'lucide-react';
import type {
  Rect,
  RedDokiaController,
  RedDokiaViewSchema
} from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

function SnapshotLabView({ controller }: { controller: RedDokiaController }) {
  const [snapshotJson, setSnapshotJson] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const handleExport = () => {
    const json = controller.exportLayoutJson();
    setSnapshotJson(json);
    setStatusMsg('✓ 전체 상태 스냅샷(rootGrid + floatingGroups + runtimeViews + theme)을 직렬화했습니다.');
  };

  const handleImport = () => {
    if (!snapshotJson.trim()) return;
    const ok = controller.importLayoutJson(snapshotJson);
    setStatusMsg(
      ok
        ? '✓ JSON 스냅샷으로부터 전체 레이아웃을 무손실 복원했습니다!'
        : '✗ 유효하지 않은 JSON 스냅샷입니다.'
    );
  };

  return (
    <div className="p-4 h-full overflow-auto space-y-3">
      <StepMissionCard
        stepNumber="STEP 16"
        title="120fps onViewResize, 키보드 접근성(SPEC 21) & 전체 상태 JSON 스냅샷(SPEC 15)"
        atomicFeature="onViewResize · WAI-ARIA Keyboard · exportLayoutJson"
        description="분할선이나 플로팅 창을 리사이즈할 때 onViewResize(viewId, rect)를 통해 120fps로 정확한 픽셀 크기가 전달됩니다. 또한 키보드만으로 탭(←/→)과 분할선(←/→ 10px, Shift+←/→ 40px, Enter 균등 분할)을 조작할 수 있으며, exportLayoutJson()으로 플로팅 창과 동적 탭까지 100% 직렬화/복원합니다."
        apiTags={[
          'onViewResize(id, rect)',
          'exportLayoutJson()',
          'importLayoutJson(raw)',
          'Roving tabIndex'
        ]}
        missions={[
          '분할선을 드래그하며 우측 Resize Telemetry 패널의 픽셀 수치와 호출 카운터가 120fps로 갱신되는지 확인하세요.',
          '탭 헤더나 분할선(Sash)을 클릭해 포커스한 뒤 키보드 화살표(← / → / Shift+← / Enter)를 눌러 조작해 보세요.',
          '아래 [Export Snapshot JSON]을 누른 뒤 레이아웃을 마음껏 바꾸고 [Import Snapshot JSON]으로 원상 복원해 보세요!'
        ]}
      >
        <div className="space-y-2.5 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Snapshot JSON (현재 상태 캡처)</span>
            </button>
            <button
              type="button"
              onClick={handleImport}
              disabled={!snapshotJson}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#57965C] hover:bg-[#4B8550] disabled:opacity-40 text-white flex items-center gap-1.5 transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import Snapshot JSON (캡처 시점으로 복원)</span>
            </button>
          </div>

          {statusMsg && (
            <div className="text-[12px] font-mono text-[#00CDD7]">{statusMsg}</div>
          )}

          {snapshotJson && (
            <textarea
              value={snapshotJson}
              onChange={e => setSnapshotJson(e.target.value)}
              rows={6}
              className="w-full rounded-lg bg-black/40 border border-[var(--rd-border)] p-3 font-mono text-[11.5px] leading-[1.55] text-[var(--rd-text-main)]"
            />
          )}
        </div>
      </StepMissionCard>
    </div>
  );
}

export function createStep16Views(
  rects: Record<string, Rect>,
  callbackCount: number
): RedDokiaViewSchema[] {
  const teleRect = rects['resize-telemetry'];

  return [
    {
      id: 'snapshot-lab',
      title: 'Snapshot & A11y Lab',
      icon: Download,
      closable: false,
      render: ({ controller }) => <SnapshotLabView controller={controller} />
    },
    {
      id: 'a11y-guide',
      title: 'Keyboard A11y Guide (SPEC 21)',
      icon: Keyboard,
      render: () => (
        <div className="p-5 h-full overflow-auto space-y-3 text-[13px]">
          <div className="flex items-center gap-2 font-semibold text-[14px]">
            <Keyboard className="w-4 h-4 text-[#00CDD7]" />
            <span>WAI-ARIA 키보드 내비게이션 단축키</span>
          </div>
          <ul className="space-y-2 font-mono text-[12px] text-[var(--rd-text-muted)] leading-[1.6]">
            <li>• <strong className="text-[var(--rd-text-main)]">[Tab Header Focus] + ← / →</strong> : 이전/다음 탭 즉시 전환</li>
            <li>• <strong className="text-[var(--rd-text-main)]">[Tab Header Focus] + Home / End</strong> : 첫 번째 / 마지막 탭으로 이동</li>
            <li>• <strong className="text-[var(--rd-text-main)]">[Tab Header Focus] + Delete</strong> : 현재 탭 닫기</li>
            <li>• <strong className="text-[var(--rd-text-main)]">[Sash Separator Focus] + Arrow</strong> : 10px 단위 정밀 리사이즈</li>
            <li>• <strong className="text-[var(--rd-text-main)]">[Sash Separator Focus] + Shift + Arrow</strong> : 40px 단위 고속 리사이즈</li>
            <li>• <strong className="text-[var(--rd-text-main)]">[Sash Separator Focus] + Enter</strong> : 형제 패널 균등 분할 (equalizeSplit)</li>
          </ul>
        </div>
      )
    },
    {
      id: 'resize-telemetry',
      title: '120fps onViewResize Telemetry',
      icon: Gauge,
      closable: false,
      render: () => (
        <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3.5">
          <Gauge className="w-9 h-9 text-[#00CDD7]" />
          <div className="text-[14px] font-semibold">Real-time Pixel Geometry (onViewResize)</div>
          <div className="rounded-xl bg-[var(--rd-group-header-bg)]/50 border border-[var(--rd-border)] p-4 font-mono text-[12.5px] tabular-nums space-y-2 w-full max-w-xs">
            <div className="flex justify-between">
              <span className="text-[var(--rd-text-muted)]">Width:</span>
              <span className="text-[#00CDD7] font-semibold">
                {teleRect ? Math.round(teleRect.width) : 440} px
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--rd-text-muted)]">Height:</span>
              <span className="text-[#00CDD7] font-semibold">
                {teleRect ? Math.round(teleRect.height) : 600} px
              </span>
            </div>
            <div className="flex justify-between border-t border-[var(--rd-border)] pt-2">
              <span className="text-[var(--rd-text-muted)]">Resize Events:</span>
              <span className="text-emerald-400 font-semibold">{callbackCount} calls</span>
            </div>
          </div>
          <p className="text-[12.5px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
            중앙 분할선을 움직이거나 키보드로 조절하면 WebGPU/Canvas 뷰포트 리사이즈에 필요한 정확한 픽셀 치수가 즉시 전달됩니다.
          </p>
        </div>
      )
    }
  ];
}
