import React, { useState } from 'react';
import { Activity, Download, Palette, Upload } from 'lucide-react';
import type { RedDokiaThemeId, RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export interface ThemeStepBridge {
  lastResizeTextRef: React.RefObject<HTMLSpanElement | null>;
}

const THEME_PRESETS: { id: RedDokiaThemeId; label: string }[] = [
  { id: 'ws-islands', label: 'Islands Dark (ws-islands)' },
  { id: 'ws-darcula', label: 'Darcula (ws-darcula)' },
  { id: 'ws-light', label: 'Islands Light (ws-light)' },
  { id: 'ws-classic-light', label: 'Classic Light (ws-classic-light)' }
];

export function createStep14Views(bridge: ThemeStepBridge): RedDokiaViewSchema[] {
  return [
    {
      id: 'theme-a11y-snapshot-guide',
      title: 'Themes · 120fps Resize · Snapshot JSON',
      icon: Palette,
      closable: false,
      render: ({ controller, layoutState }) => {
        const [jsonBuffer, setJsonBuffer] = useState('');
        const [statusMsg, setStatusMsg] = useState('');

        return (
          <div className="p-4 h-full overflow-auto">
            <StepMissionCard
              stepNumber="STEP 14"
              specBadge="SPEC 16 · 17 · 22 · 23 · 27"
              title="Zero-Bleed CSS 테마 · 120fps onViewResize · 키보드 A11y · JSON 스냅샷"
              atomicFeature="setTheme · onViewResize · exportLayoutJson"
              description="reddokia/style.css는 호스트 앱의 전역 스타일을 오염시키지 않는 Zero-Bleed 아키텍처(SPEC 27)로 설계되었으며 4종의 기본 테마를 내장합니다. 또한 Sash 드래그 시 React 리렌더링 없이 120fps로 onViewResize 콜백을 브로드캐스트하고, 전체 레이아웃을 JSON으로 직렬화/역직렬화합니다."
              apiTags={[
                'controller.setTheme(id)',
                'onViewResize(event)',
                'WAI-ARIA Separator A11y',
                'exportLayoutJson()'
              ]}
              missions={[
                '아래 테마 버튼 4종을 클릭하여 Islands Dark, Darcula, Islands Light, Classic Light 테마를 즉시 전환해 보세요.',
                '중앙 분할선(Sash)을 클릭해 포커스한 뒤 키보드 화살표 키(←/→) 또는 마우스 드래그로 우측 120fps onViewResize 텔레메트리를 확인해 보세요.',
                '"Export JSON" 버튼으로 현재 레이아웃 스냅샷을 추출하고, 레이아웃을 바꾼 뒤 "Import JSON"으로 복원해 보세요.'
              ]}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {THEME_PRESETS.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => controller.setTheme(t.id)}
                      className={`h-7 px-3 rounded-[6px] text-[11.5px] font-mono border transition-colors ${
                        layoutState.wsTheme === t.id
                          ? 'bg-[#3574F0] border-[#3574F0] text-white font-semibold'
                          : 'bg-[var(--rd-group-header-bg)] border-[var(--rd-border)] text-[var(--rd-text-main)]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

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
          <p className="text-[var(--rd-text-muted)] leading-[1.6]">
            분할선(Sash)을 클릭해 포커스한 뒤 키보드의 <kbd className="px-1 py-0.5 rounded bg-[var(--rd-group-header-bg)] font-mono">←</kbd> <kbd className="px-1 py-0.5 rounded bg-[var(--rd-group-header-bg)] font-mono">→</kbd> 화살표 키(Shift 조합 시 50px 점프)와 <kbd className="px-1 py-0.5 rounded bg-[var(--rd-group-header-bg)] font-mono">Enter</kbd>(50:50 균등 분할)를 눌러 WAI-ARIA 키보드 접근성을 테스트해 보세요.
          </p>
        </div>
      )
    }
  ];
}
