import React from 'react';
import { Palette, Sparkles, SunMoon } from 'lucide-react';
import type { RedDokiaThemeId, RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

const BUILTIN_THEMES: { id: RedDokiaThemeId; label: string; desc: string }[] = [
  { id: 'ws-islands', label: 'Islands Dark', desc: 'JetBrains Islands 둥근 아일랜드 다크' },
  { id: 'ws-darcula', label: 'Classic Darcula', desc: '1px 직각 보더 클래식 다크' },
  { id: 'ws-light', label: 'Islands Light', desc: '화사한 Islands 라이트 테마' },
  { id: 'ws-classic-light', label: 'Classic Light', desc: '고대비 직각 보더 라이트 테마' }
];

export function createStep15Views(
  accentOverride: string,
  onAccentChange: (color: string) => void,
  islandGapOverride: number,
  onGapChange: (gap: number) => void
): RedDokiaViewSchema[] {
  return [
    {
      id: 'theme-studio',
      title: 'CSS-First Theme Studio',
      icon: Palette,
      closable: false,
      render: ({ controller }) => (
        <div className="p-4 h-full overflow-auto">
          <StepMissionCard
            stepNumber="STEP 15"
            title="CSS-First 테마 아키텍처 (themes.css & --rd-* 변수) & 쉘 슬롯"
            atomicFeature="[data-reddokia-theme] & --rd-* CSS Variables"
            description="RedDokia의 모든 시각 디자인 토큰은 TS 하드코딩이 아닌 순수 CSS(src/themes/themes.css)의 [data-reddokia-theme='...'] 선택자로 분리되어 있습니다(SPEC 18). 호스트 앱은 내장 테마 4종을 즉시 전환하거나 --rd-* CSS 변수를 덮어써서 JS 리렌더 없이 브랜드 테마를 완성할 수 있습니다."
            apiTags={[
              'themes.css',
              '[data-reddokia-theme]',
              '--rd-accent-color',
              'topBarCenterSlot'
            ]}
            missions={[
              '아래 4개 내장 테마 버튼(Islands Dark, Darcula, Light, Classic Light)을 클릭해 다크/라이트 모드를 즉시 전환해 보세요.',
              'Accent Color 피커와 Island Gap 슬라이더를 조절해 --rd-* CSS 변수가 실시간으로 반영되는지 확인하세요.',
              '상단 TopBar 중앙과 하단 StatusBar 우측에 호스트 커스텀 슬롯이 주입된 것도 확인하세요.'
            ]}
          >
            <div className="space-y-3 pt-1">
              <div className="grid grid-cols-2 gap-2">
                {BUILTIN_THEMES.map(t => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => controller.setTheme(t.id)}
                    className="p-3 rounded-xl border border-[var(--rd-border)] bg-[var(--rd-group-header-bg)]/45 hover:border-[var(--rd-accent)]/60 text-left transition-all"
                  >
                    <div className="text-[13px] font-semibold flex items-center gap-1.5 text-[var(--rd-text-main)]">
                      <SunMoon className="w-3.5 h-3.5 text-[var(--rd-accent-teal)]" />
                      <span>{t.label}</span>
                    </div>
                    <div className="text-[11.5px] text-[var(--rd-text-muted)] mt-0.5">{t.desc}</div>
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-[var(--rd-group-header-bg)]/45 border border-[var(--rd-border)] p-3.5 flex flex-wrap items-center justify-between gap-4">
                <label className="flex items-center gap-2 text-[12px] font-mono">
                  <span>--rd-accent-color:</span>
                  <input
                    type="color"
                    value={accentOverride}
                    onChange={e => onAccentChange(e.target.value)}
                    className="w-7 h-6 rounded cursor-pointer border-0 bg-transparent"
                  />
                  <span className="text-[var(--rd-text-muted)]">{accentOverride}</span>
                </label>

                <label className="flex items-center gap-2 text-[12px] font-mono tabular-nums">
                  <span>islandGap: {islandGapOverride}px</span>
                  <input
                    type="range"
                    min={0}
                    max={14}
                    value={islandGapOverride}
                    onChange={e => onGapChange(Number(e.target.value))}
                    className="w-28 accent-[var(--rd-accent)]"
                  />
                </label>
              </div>
            </div>
          </StepMissionCard>
        </div>
      )
    },
    {
      id: 'theme-preview-card',
      title: 'Surface Token Inspector',
      icon: Sparkles,
      closable: false,
      render: () => (
        <div className="p-5 h-full flex flex-col justify-center space-y-3.5 text-[12.5px] font-mono">
          <div className="font-semibold text-[14px] font-sans text-[var(--rd-text-main)]">
            Active CSS Variables (--rd-*)
          </div>
          <div className="rounded-xl border border-[var(--rd-border)] p-3.5 space-y-1.5 bg-[var(--rd-group-header-bg)]/45 text-[12px]">
            <div>--rd-shell-bg</div>
            <div>--rd-panel-bg / --rd-editor-bg</div>
            <div>--rd-group-header-bg</div>
            <div>--rd-text-main / --rd-text-muted</div>
            <div className="text-[var(--rd-accent)] font-semibold">--rd-accent: {accentOverride}</div>
            <div>--rd-island-gap: {islandGapOverride}px</div>
          </div>
          <p className="font-sans text-[13px] text-[var(--rd-text-muted)] leading-[1.6]">
            라이트 테마(<code>ws-light</code>, <code>ws-classic-light</code>)로 전환해도 모든 텍스트 대비와 보더가 CSS 변수에 의해 자동으로 최적화됩니다.
          </p>
        </div>
      )
    }
  ];
}
