var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left workspace sidebar panel ('workspace') synchronized with the EdgeBar rail and StatusBar.
 * [KO] 좌측 EdgeBar 레일 및 하단 StatusBar 카운터와 연동되는 사이드바 패널입니다.
 */
export default function WorkspacePanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Workspace</h3>
      <ul>
        <li>
          Size: {Math.round(width)} × {Math.round(height)}px
        </li>
        <li>Synced with left EdgeBar rail and StatusBar</li>
      </ul>
    </div>
  );
}
`;export{e as default};