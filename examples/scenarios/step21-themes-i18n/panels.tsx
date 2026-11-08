import React from 'react';
import { Globe } from 'lucide-react';
import type { RedDokiaThemeId, RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

const THEME_PRESETS: { id: RedDokiaThemeId; label: string }[] = [
  { id: 'ws-islands', label: 'Islands Dark (ws-islands)' },
  { id: 'ws-darcula', label: 'Darcula (ws-darcula)' },
  { id: 'ws-light', label: 'Islands Light (ws-light)' },
  { id: 'ws-classic-light', label: 'Classic Light (ws-classic-light)' }
];

export const CssThemeGuidePanel: React.FC<RedDokiaViewRenderProps> = ({
  controller,
  layoutState
}) => {
  const currentLocale = controller.getLocale();
  return (
    <div className="p-4 h-full overflow-auto">
      <StepMissionCard
        stepNumber="STEP 21"
        specBadge="SPEC 16 · 27 · 44 · Themes & i18n"
        title="Zero-Bleed CSS 테마 아키텍처 & 런타임 다국어(ko / en) 전환"
        atomicFeature="setTheme · setLocale('ko' | 'en') · --rd-*"
        description="reddokia/style.css는 .reddokia-root 내부로 완전 격리(Zero-Bleed)되어 호스트 앱 스타일을 오염시키지 않으며, setTheme()로 4종의 기본 테마를, setLocale('ko' | 'en')로 내장 UI 언어(우클릭 메뉴, 커맨드 팔레트, 툴팁)를 실시간 전환합니다."
        apiTags={[
          'controller.setTheme(id)',
          "controller.setLocale('ko' | 'en')",
          'controller.getLocale()'
        ]}
        missions={[
          '아래 4종의 프리셋 테마 버튼을 클릭해 다크/라이트 및 Islands Gap 변화를 확인해 보세요.',
          '한글(ko) / English(en) 버튼을 전환한 뒤 상단 탭을 우클릭하여 컨텍스트 메뉴 언어가 즉시 바뀌는지 확인해 보세요.'
        ]}
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-2">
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
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {(['ko', 'en'] as const).map(loc => (
              <button
                key={loc}
                type="button"
                onClick={() => controller.setLocale(loc)}
                className={`h-7 px-3 rounded-[6px] text-[11.5px] font-mono border flex items-center gap-1.5 transition-colors ${
                  currentLocale === loc
                    ? 'bg-[#00CDD7]/20 border-[#00CDD7]/50 text-[#00CDD7] font-semibold'
                    : 'bg-[var(--rd-group-header-bg)] border-[var(--rd-border)] text-[var(--rd-text-main)]'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Locale: {loc.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>
      </StepMissionCard>
    </div>
  );
};

export const CssThemePreviewSidePanel: React.FC<RedDokiaViewRenderProps> = ({
  controller,
  layoutState
}) => (
  <div className="p-3.5 text-[12.5px] space-y-2 font-mono">
    <div className="text-[var(--rd-accent-teal)] font-semibold">
      Theme: {layoutState.wsTheme}
    </div>
    <div className="text-[#70A7FF] font-semibold">
      Locale: {controller.getLocale().toUpperCase()}
    </div>
    <p className="text-[var(--rd-text-muted)] font-sans text-[12px]">
      모든 배경, 테두리, 아일랜드 간격 및 내장 다국어 문자열이 실시간으로 반영됩니다.
    </p>
  </div>
);
