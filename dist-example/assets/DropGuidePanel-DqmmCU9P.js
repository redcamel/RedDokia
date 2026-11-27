var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Sidebar guide explaining both pointer-based \`startExternalDrag\` and HTML5 / OS file \`onExternalNativeDrop\`.
 * [KO] 포인터 기반 \`startExternalDrag\`와 HTML5 / OS 파일 드롭(\`onExternalNativeDrop\`) 사용법을 안내하는 패널입니다.
 */
export default function DropGuidePanel({ layoutState }: RedDokiaViewRenderProps) {
  const runtimeCount = Object.keys(layoutState.runtimeViews ?? {}).length;

  return (
    <div style={{ padding: 20 }}>
      <h3>External Drag &amp; Drop</h3>
      <ul>
        <li>
          <strong>Palette Drag</strong>: Grab either <code>⋮⋮ Drag Widget</code>{' '}
          button in the top bar and drop onto any edge or center zone.
        </li>
        <li>
          <strong>Native / OS Drop</strong>: Drag the dashed{' '}
          <code>📄 Drop File / Asset</code> chip or drop a real file from your OS
          file explorer.
        </li>
        <li>
          Dropped runtime tabs: <strong>{runtimeCount}</strong>
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};