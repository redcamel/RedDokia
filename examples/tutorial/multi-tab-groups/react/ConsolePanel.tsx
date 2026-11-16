import type { RedDokiaViewRenderProps } from 'reddokia';

export default function ConsolePanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Console</h3>
      <ul>
        <li>
          Slot: <code>bottom</code> ({Math.round(width)} × {Math.round(height)}
          px)
        </li>
        <li>
          Grouped with <code>Problems</code> inside{' '}
          <code>{"bottom: { views: ['console', 'problems'], activeViewId: 'problems' }"}</code>
        </li>
      </ul>
      <button type="button" onClick={() => controller.activateView('problems')}>
        Switch to Problems Tab
      </button>
    </div>
  );
}
