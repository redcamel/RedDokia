import type { RedDokiaViewRenderProps } from 'reddokia/react';

/**
 * [EN] Lower pane in the left vertical split. Reads `groupId` to show which split group currently hosts this tab.
 * [KO] 좌측 수직 분할(col)의 하단 패널입니다. `groupId`를 읽어 현재 이 탭이 속한 분할 그룹 ID를 실시간 표시합니다.
 */
export default function BottomLeftPanel({ groupId }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Bottom-Left (col)</h3>
      <ul>
        <li>
          Host group: <code>groupId: {groupId}</code>
        </li>
        <li>Drag this tab onto another pane to see groupId update live</li>
      </ul>
    </div>
  );
}
