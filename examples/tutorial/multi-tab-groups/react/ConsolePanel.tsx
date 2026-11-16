export default function ConsolePanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Console</h3>
      <ul>
        <li>
          Slot: <code>bottom</code>
        </li>
        <li>
          Grouped with <code>Problems</code> inside{' '}
          <code>{`bottomLeftEdgeBar: { views: ['console', 'problems'], activeViewId: 'problems' }`}</code>
        </li>
      </ul>
    </div>
  );
}
