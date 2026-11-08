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
                    className="p-2.5 rounded-lg border border-white/15 bg-black/20 hover:bg-black/35 text-left transition-all"
                  >
                    <div className="text-xs font-bold flex items-center gap-1.5">
                      <SunMoon className="w-3.5 h-3.5 text-[#00CDD7]" />
                      <span>{t.label}</span>
                    </div>
                    <div className="text-[10px] opacity-70 mt-0.5">{t.desc}</div>
                  </button>
                ))}
              </div>

              <div className="rounded-lg bg-black/25 border border-white/10 p-3 flex flex-wrap items-center justify-between gap-4">
                <label className="flex items-center gap-2 text-xs font-mono">
                  <span>--rd-accent-color:</span>
                  <input
                    type="color"
                    value={accentOverride}
                    onChange={e => onAccentChange(e.target.value)}
                    className="w-7 h-6 rounded cursor-pointer border-0 bg-transparent"
                  />
                  <span className="opacity-80">{accentOverride}</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-mono">
                  <span>islandGap: {islandGapOverride}px</span>
                  <input
                    type="range"
                    min={0}
                    max={14}
                    value={islandGapOverride}
                    onChange={e => onGapChange(Number(e.target.value))}
                    className="w-28"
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
        <div className="p-5 h-full flex flex-col justify-center space-y-3 text-xs font-mono">
          <div className="font-bold text-sm font-sans">Active CSS Variables (--rd-*)</div>
          <div className="rounded-lg border border-white/15 p-3 space-y-1.5 bg-black/15">
            <div>--rd-bg-canvas</div>
            <div>--rd-bg-island</div>
            <div>--rd-bg-header</div>
            <div>--rd-text-main / --rd-text-muted</div>
            <div>--rd-accent-color: {accentOverride}</div>
            <div>--rd-island-gap: {islandGapOverride}px</div>
          </div>
          <p className="font-sans opacity-75 leading-relaxed">
            라이트 테마(<code>ws-light</code>, <code>ws-classic-light</code>)로 전환해도 모든 텍스트 대비와 보더가 CSS 변수에 의해 자동으로 최적화됩니다.
          </p>
        </div>
      )
    }
  ];
}
