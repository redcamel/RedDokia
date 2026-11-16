import type { RedDokiaViewRenderProps } from 'reddokia';

export default function InspectorPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Inspector</h3>
      <ul>
        <li>
          Slot: <code>right</code> ({Math.round(width)} × {Math.round(height)}px)
        </li>
        <li>
          Configured via <code>{"right: { views: ['inspector'], size: 220 }"}</code>
        </li>
      </ul>
    </div>
  );
}
