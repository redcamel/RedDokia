import React, { useState } from 'react';
import { AlertCircle, Bell, FileEdit, Save } from 'lucide-react';
import type { RedDokiaController, RedDokiaViewSchema } from '../../../src';
import { StepMissionCard } from '../../components/StepMissionCard';

function LiveDirtyEditor({ controller }: { controller: RedDokiaController }) {
  const [text, setText] = useState(
    '// 여기에 글자를 타이핑하면 즉시 탭 헤더에 파란색 dirty 점(●)이 켜집니다!\nexport const version = "1.0.0";'
  );
  const [isDirty, setIsDirty] = useState(true);

  const handleChange = (val: string) => {
    setText(val);
    setIsDirty(true);
    controller.updateViewMetadata('live-editor', { dirty: true });
  };

  const handleSave = () => {
    setIsDirty(false);
    controller.updateViewMetadata('live-editor', { dirty: false });
  };

  return (
    <div className="p-4 h-full overflow-auto space-y-3">
      <StepMissionCard
        stepNumber="STEP 08"
        title="미저장 표시자 (dirty ●) & 실시간 알림 배지 (badge)"
        atomicFeature="dirty · badge · updateViewMetadata"
        description="controller.updateViewMetadata(viewId, { dirty, badge, title })를 호출하면 전체 레이아웃 리렌더 없이 탭 헤더의 미저장 인디케이터 점(●), 배지 숫자, 탭 타이틀만 즉시 갱신됩니다."
        apiTags={[
          'dirty?: boolean',
          'badge?: string | number',
          'updateViewMetadata(id, patch)'
        ]}
        missions={[
          '아래 코드 에디터의 내용을 수정한 뒤 상단 탭 헤더의 파란색 dirty 점(●)을 확인하세요.',
          '[저장 (dirty 해제)] 버튼을 눌러 탭의 dirty 점(●)이 사라지는지 확인하세요.',
          '우측 Diagnostics 패널에서 배지 카운트를 실시간으로 올리고 내려보세요.'
        ]}
      >
        <div className="space-y-2.5 pt-1">
          <textarea
            value={text}
            onChange={e => handleChange(e.target.value)}
            rows={4}
            className="w-full rounded-lg bg-black/35 border border-[var(--rd-border)] p-3 font-mono text-[12.5px] leading-[1.6] text-[var(--rd-text-main)] focus:outline-none focus:border-[#3574F0]"
          />
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-mono">
              상태:{' '}
              {isDirty ? (
                <span className="text-[#3574F0] font-semibold">● 미저장 변경사항 있음 (dirty: true)</span>
              ) : (
                <span className="text-emerald-400 font-semibold">✓ 저장 완료 (dirty: false)</span>
              )}
            </span>
            <button
              type="button"
              onClick={handleSave}
              className="h-8 px-3 rounded-[7px] text-[12.5px] font-medium bg-[#57965C] hover:bg-[#4B8550] text-white flex items-center gap-1.5 transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>저장 (dirty: false)</span>
            </button>
          </div>
        </div>
      </StepMissionCard>
    </div>
  );
}

function LiveBadgePanel({ controller }: { controller: RedDokiaController }) {
  const [count, setCount] = useState(3);

  const updateCount = (next: number) => {
    const clamped = Math.max(0, next);
    setCount(clamped);
    controller.updateViewMetadata('diagnostics-panel', {
      badge: clamped > 0 ? clamped : undefined
    });
  };

  return (
    <div className="p-5 h-full flex flex-col justify-center items-center text-center space-y-3.5">
      <Bell className="w-8 h-8 text-[#E5A00D]" />
      <div className="text-[14px] font-semibold tabular-nums">실시간 탭 배지 (badge: {count})</div>
      <p className="text-[13px] text-[var(--rd-text-muted)] max-w-xs leading-[1.6]">
        상단 <code>Diagnostics</code> 탭 헤더 우측에 표시되는 배지 숫자를 런타임에 제어합니다.
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => updateCount(count + 1)}
          className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[#3574F0] hover:bg-[#2E65D8] text-white transition-colors"
        >
          + 배지 카운트 증가
        </button>
        <button
          type="button"
          onClick={() => updateCount(0)}
          className="h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium bg-[var(--rd-group-header-bg)] hover:bg-[var(--rd-border)]/60 border border-[var(--rd-border)] transition-colors"
        >
          배지 숨기기 (0)
        </button>
      </div>
    </div>
  );
}

export const step08Views: RedDokiaViewSchema[] = [
  {
    id: 'live-editor',
    title: 'shader.wgsl',
    icon: FileEdit,
    dirty: true,
    closable: false,
    render: ({ controller }) => <LiveDirtyEditor controller={controller} />
  },
  {
    id: 'diagnostics-panel',
    title: 'Diagnostics',
    icon: AlertCircle,
    badge: 3,
    closable: false,
    render: ({ controller }) => <LiveBadgePanel controller={controller} />
  }
];
