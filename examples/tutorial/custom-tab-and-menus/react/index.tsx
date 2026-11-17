import React, { useRef } from 'react';
import { RedDokiaIcons, RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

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

/**
 * [EN] Mounts the Group Header Actions (`renderGroupHeaderActions`), Tab Context Menu (`getTabContextMenuItems`), and View Duplication (`onDuplicateView`) workspace in React.
 * [KO] React 환경에서 그룹 헤더 버튼(`renderGroupHeaderActions`), 탭 우클릭 메뉴(`getTabContextMenuItems`), 뷰 복제(`onDuplicateView`)가 결합된 워크스페이스를 렌더링합니다.
 */
export default function App() {
  const seqRef = useRef(1);

  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      showGroupHeaderActions={true}
      // [EN] 1. Inject a `+ New Tab` action button into every group header
      // [KO] 1. 모든 그룹 헤더 우측 액션 슬롯에 `+ New Tab` 버튼 주입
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
              icon: RedDokiaIcons.Activity,
              params: { status: 'healthy', latency: '8ms' },
            });
          }}
        >
          + New Tab
        </button>
      )}
      // [EN] 2. Append custom actions to the tab right-click context menu
      // [KO] 2. 탭 우클릭 컨텍스트 메뉴에 커스텀 항목(`Toggle [VERIFIED] Tag`) 추가
      getTabContextMenuItems={({ viewId, viewSpec, controller }) => [
        {
          id: 'toggle-verified-tag',
          label: 'Toggle [VERIFIED] Tag',
          icon: RedDokiaIcons.CheckCircle2,
          dividerBefore: true,
          action: () => {
            const current = viewSpec?.title || viewId;
            const nextTitle = current.startsWith('[VERIFIED] ')
              ? current.replace('[VERIFIED] ', '')
              : `[VERIFIED] ${current}`;
            controller.updateView(viewId, { title: nextTitle });
          },
        },
      ]}
      // [EN] 3. Clone a single-tab group when the user clicks Split Right/Down on its header
      // [KO] 3. 탭이 1개인 그룹 헤더에서 분할 버튼을 눌렀을 때 복제할 뷰 스키마 반환
      onDuplicateView={(sourceViewId) => {
        seqRef.current += 1;
        const n = seqRef.current;
        return {
          id: `${sourceViewId}-dup-${n}`,
          templateId: 'api-gateway',
          title: `Replica #${n}`,
          icon: RedDokiaIcons.Activity,
          params: { status: 'healthy', latency: '6ms' },
        };
      }}
    />
  );
}
