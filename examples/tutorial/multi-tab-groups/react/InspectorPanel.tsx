export default function InspectorPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Inspector</h3>
      <ul>
        <li>
          Slot: <code>rightTopEdgeBar</code>
        </li>
        <li>
          Configured via{' '}
          <code>{`rightTopEdgeBar: { views: ['inspector'], size: 220 }`}</code>
        </li>
      </ul>
    </div>
  );
}
