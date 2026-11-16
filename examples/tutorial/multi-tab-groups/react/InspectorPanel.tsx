export default function InspectorPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Inspector</h3>
      <ul>
        <li>
          Slot: <code>right</code>
        </li>
        <li>
          Configured via{' '}
          <code>{`right: { views: ['inspector'], size: 220 }`}</code>
        </li>
      </ul>
    </div>
  );
}
