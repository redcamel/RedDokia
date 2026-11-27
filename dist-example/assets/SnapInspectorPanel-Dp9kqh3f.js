var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Third group in \`contents\` configured with \`snap: true\`, \`size: 240\`, \`minSize: 180\`, and \`maxSize: 360\`.
 * [KO] \`contents\` 내에서 \`snap: true\`, \`size: 240\`, \`minSize: 180\`, \`maxSize: 360\`이 설정된 스냅 접기 그룹입니다.
 */
export default function SnapInspectorPanel({ width }: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Snap Collapse Group</h3>
      <ul>
        <li>
          Current width: <strong>{Math.round(width)}px</strong> (bounds:{' '}
          <code>180px ~ 360px</code>)
        </li>
        <li>
          <code>snap: true</code> — Drag the left divider past{' '}
          <strong>180px</strong> toward the right edge (under 90px) to snap-collapse
          this group shut.
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};