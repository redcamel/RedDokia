var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Bottom tool panel ('terminal') docked in \`bottomLeftEdgeBar\`.
 * [KO] \`bottomLeftEdgeBar\` 슬롯에 배치된 하단 터미널 패널입니다.
 */
export default function TerminalPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Terminal</h3>
      <ul>
        <li>
          Slot: <code>bottomLeftEdgeBar</code>
        </li>
        <li>
          Viewport: {Math.round(width)} × {Math.round(height)}px
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};