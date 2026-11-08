import React from 'react';
import { Layers, Palette } from 'lucide-react';
import type { RedDokiaThemeId, RedDokiaViewSchema } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

const THEME_PRESETS: { id: RedDokiaThemeId; label: string }[] = [
  { id: 'ws-islands', label: 'Islands Dark (ws-islands)' },
  { id: 'ws-darcula', label: 'Darcula (ws-darcula)' },
  { id: 'ws-light', label: 'Islands Light (ws-light)' },
  { id: 'ws-classic-light', label: 'Classic Light (ws-classic-light)' }
];

export const step19Views: RedDokiaViewSchema[] = [
  {
    id: 'css-theme-guide',
    title: 'Zero-Bleed CSS Themes Lab',
    icon: Palette,
    closable: false,
    render: ({ controller, layoutState }) => (
      <div className="p-4 h-full overflow-auto">
        <StepMissionCard
          stepNumber="STEP 19"
          specBadge="SPEC 16 · 17 · 27 · Zero-Bleed CSS"
          title="Zero-Bleed CSS-First 테마 아키텍처 & 쉘 슬롯 제어"
          atomicFeature="setTheme · [data-reddokia-theme] · --rd-*"
          description="reddokia/style.css는 전역 Tailwind Preflight 없이 .reddokia-root 내부로 완전 격리(Zero-Bleed, SPEC 27)되어 호스트 앱의 스타일을 절대 오염시키지 않으며, CSS 커스텀 프로퍼티(--rd-*) 기반으로 4종의 기본 테마를 즉시 전환합니다."
          apiTags={[
            "import 'reddokia/style.css'",
            'controller.setTheme(id)',
            'customTheme'
          ]}
          missions={[
            '아래 4종의 프리셋 테마 버튼을 클릭해 다크/라이트 및 Islands Gap 레이아웃 변화를 확인해 보세요.',
            '우측 상단 TopBar의 내장 테마 스위처와도 실시간 동기화되는지 확인해 보세요.'
          ]}
        >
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
        </StepMissionCard>
      </div>
    )
  },
  {
    id: 'css-theme-preview-side',
    title: 'Theme Token Inspector',
    icon: Layers,
    render: ({ layoutState }) => (
      <div className="p-3.5 text-[12.5px] space-y-2 font-mono">
        <div className="text-[var(--rd-accent-teal)] font-semibold">
          Active: {layoutState.wsTheme}
        </div>
        <p className="text-[var(--rd-text-muted)] font-sans text-[12px]">
          모든 배경, 테두리, 아일랜드 간격이 CSS 변수로 즉시 반영됩니다.
        </p>
      </div>
    )
  }
];
