import React, { useRef } from 'react';
import { RedDokia } from 'reddokia/react';
import { step11LayoutSchema } from '../layoutSchema';
import { step11ViewsSchema } from './viewsSchema';

const DOT_BASE_STYLE: React.CSSProperties = {
  width: 8,
  height: 8,
  borderRadius: '50%',
  flexShrink: 0,
};

const LATENCY_BADGE_STYLE: React.CSSProperties = {
  padding: '1px 6px',
  borderRadius: 5,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-muted)',
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  fontSize: 12,
  fontWeight: 600,
  lineHeight: 1.3,
};

const NEW_TAB_BTN_STYLE: React.CSSProperties = {
  height: 26,
  padding: '0 10px',
  display: 'inline-flex',
  alignItems: 'center',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-accent-teal)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12,
  fontWeight: 600,
  cursor: 'pointer',
};

function getStatusDotStyle(status?: string): React.CSSProperties {
  if (status === 'critical') {
    return { ...DOT_BASE_STYLE, background: 'var(--rd-color-danger, #fb7185)' };
  }
  if (status === 'warning') {
    return { ...DOT_BASE_STYLE, background: 'var(--rd-color-warning, #fbbf24)' };
  }
  return { ...DOT_BASE_STYLE, background: 'var(--rd-color-success, #34d399)' };
}

/**
 * [EN] Mounts the Custom Tab Renderer (`renderTab`), Group Header Actions (`renderGroupHeaderActions`), and Tab Context Menu (`getTabContextMenuItems`) workspace in React.
 * [KO] React 환경에서 커스텀 탭 렌더러(`renderTab`), 그룹 헤더 버튼(`renderGroupHeaderActions`), 탭 우클릭 메뉴(`getTabContextMenuItems`)가 결합된 워크스페이스를 렌더링합니다.
 */
export function Step11CustomTabAndMenusExample() {
  const seqRef = useRef(1);

  return (
    <RedDokia
      views={step11ViewsSchema}
      layout={step11LayoutSchema}
      showGroupHeaderActions={true}
      // [EN] 1. Wrap `defaultTab` with a live status dot and latency badge
      // [KO] 1. 기본 탭(`defaultTab`) 앞뒤로 실시간 상태 점과 지연시간 배지를 합성
      renderTab={({ viewSpec, defaultTab }) => {
        const status = viewSpec?.params?.status as string | undefined;
        const latency = viewSpec?.params?.latency as string | undefined;

        return (
          <>
            <span style={getStatusDotStyle(status)} />
            {defaultTab}
            {latency && <span style={LATENCY_BADGE_STYLE}>{latency}</span>}
          </>
        );
      }}
      // [EN] 2. Inject a `+ New Tab` action button into every group header
      // [KO] 2. 모든 그룹 헤더 우측 액션 슬롯에 `+ New Tab` 버튼 주입
      renderGroupHeaderActions={({ group, controller }) => (
        <button
          type="button"
          style={NEW_TAB_BTN_STYLE}
          onClick={(e) => {
            e.stopPropagation();
            seqRef.current += 1;
            const n = seqRef.current;
            controller.openView(`service-node-${n}`, {
              templateId: 'api-gateway',
              targetGroupId: group.id,
              title: `Worker #${n}`,
              icon: 'Activity',
              params: { status: 'healthy', latency: '8ms' },
            });
          }}
        >
          + New Tab
        </button>
      )}
      // [EN] 3. Append custom actions to the tab right-click context menu
      // [KO] 3. 탭 우클릭 컨텍스트 메뉴에 커스텀 항목(`Toggle [VERIFIED] Tag`) 추가
      getTabContextMenuItems={({ viewId, viewSpec, controller }) => [
        {
          id: 'toggle-verified-tag',
          label: 'Toggle [VERIFIED] Tag',
          icon: 'CheckCircle2',
          dividerBefore: true,
          action: () => {
            const current = viewSpec?.title || viewId;
            const nextTitle = current.startsWith('[VERIFIED] ')
              ? current.replace('[VERIFIED] ', '')
              : `[VERIFIED] ${current}`;
            controller.renameView(viewId, nextTitle);
          },
        },
      ]}
      // [EN] 4. Clone a single-tab group when the user clicks Split Right/Down on its header
      // [KO] 4. 탭이 1개인 그룹 헤더에서 분할 버튼을 눌렀을 때 복제할 뷰 스키마 반환
      onDuplicateView={(sourceViewId) => {
        seqRef.current += 1;
        const n = seqRef.current;
        return {
          id: `${sourceViewId}-dup-${n}`,
          templateId: 'api-gateway',
          title: `Replica #${n}`,
          icon: 'Activity',
          params: { status: 'healthy', latency: '6ms' },
        };
      }}
    />
  );
}

export default Step11CustomTabAndMenusExample;
