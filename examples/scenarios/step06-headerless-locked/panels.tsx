import React from 'react';
import { Eye, EyeOff, Lock, Unlock } from 'lucide-react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { StepMissionCard } from '../../components/StepMissionCard';

export const HeaderlessLockedGuidePanel: React.FC<RedDokiaViewRenderProps> = ({
  controller
}) => (
  <div className="p-4 h-full overflow-auto">
    <StepMissionCard
      stepNumber="STEP 06"
      specBadge="SPEC 59 · 63 · Headerless & Locked"
      title="헤더리스 크롬(showHeader: false) & 잠금 그룹(locked: true)"
      atomicFeature="showHeader: false · locked: true · setGroupOptions"
      description="그룹에 showHeader: false를 지정하면 상단 탭 헤더 바(36px)가 완전히 숨겨져 0px 크롬 대시보드 위젯이나 전체 캔버스 뷰포트를 만들 수 있습니다. locked: true를 함께 지정하면 드래그, 탭 닫기, 분할 및 외부 탭 드롭이 모두 차단됩니다."
      apiTags={[
        'showHeader: false',
        'locked: true',
        'setGroupOptions(groupId, options)'
      ]}
      missions={[
        '우측 패널에 탭 헤더 바가 없고 콘텐츠가 100% 꽉 차 있는지(showHeader: false) 확인해 보세요.',
        '좌측 탭을 드래그해 우측 잠금 그룹(locked: true) 위로 가져갔을 때 도킹 나침반이 차단되는지 확인해 보세요.',
        '아래 버튼으로 런타임에 우측 그룹의 헤더 표시(showHeader)와 잠금(locked) 상태를 실시간 토글해 보세요.'
      ]}
    >
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() =>
            controller.setGroupOptions('kiosk-widget-group', {
              showHeader: true
            })
          }
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#3574F0]/20 hover:bg-[#3574F0] border border-[#3574F0]/40 text-[#70A7FF] hover:text-white flex items-center gap-1.5"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>헤더 표시 (showHeader: true)</span>
        </button>
        <button
          type="button"
          onClick={() =>
            controller.setGroupOptions('kiosk-widget-group', {
              showHeader: false
            })
          }
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-[#00CDD7]/15 hover:bg-[#00CDD7]/30 border border-[#00CDD7]/35 text-[#00CDD7] flex items-center gap-1.5"
        >
          <EyeOff className="w-3.5 h-3.5" />
          <span>헤더 숨김 (showHeader: false)</span>
        </button>
        <button
          type="button"
          onClick={() =>
            controller.setGroupOptions('kiosk-widget-group', {
              locked: false,
              showHeader: true
            })
          }
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/40 text-emerald-300 flex items-center gap-1.5"
        >
          <Unlock className="w-3.5 h-3.5" />
          <span>잠금 해제 (locked: false)</span>
        </button>
        <button
          type="button"
          onClick={() =>
            controller.setGroupOptions('kiosk-widget-group', {
              locked: true,
              showHeader: false
            })
          }
          className="h-7 px-3 rounded-[6px] text-[12px] font-medium bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-300 flex items-center gap-1.5"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>다시 잠금 + 헤더 숨김</span>
        </button>
      </div>
    </StepMissionCard>
  </div>
);

export const KioskCanvasWidgetPanel: React.FC<RedDokiaViewRenderProps> = ({
  width,
  height
}) => (
  <div className="p-6 h-full flex flex-col justify-center items-center text-center bg-gradient-to-br from-[#0E131F] to-[#0A0D14] space-y-3">
    <span className="px-2.5 py-1 rounded-full bg-[#00CDD7]/15 border border-[#00CDD7]/35 font-mono text-[11px] text-[#00CDD7]">
      0px Header Chrome · Locked Kiosk Group
    </span>
    <div className="text-[15px] font-semibold text-[#F1F3F7]">
      Headerless &amp; Locked Dashboard Widget
    </div>
    <div className="text-[12.5px] font-mono text-[#70A7FF]">
      Full Content Viewport: {Math.round(width)}px × {Math.round(height)}px
    </div>
    <p className="text-[12px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
      상단 탭 바 없이 그룹 전체 높이를 100% 활용하며, 실수로 닫히거나 다른 탭이 섞이지 않도록 보호됩니다.
    </p>
  </div>
);
