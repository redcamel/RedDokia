export default function EditorBPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Editor B</h3>
      <ul>
        <li>
          Stacked in <code>{`contents: ['editor-a', 'editor-b']`}</code>
        </li>
        <li>
          Uses a built-in icon constant (
          <code>icon: RedDokiaIcons.Sparkles</code>)
        </li>
        <li>
          Drag this tab header onto another zone or edge to split into a new
          group
        </li>
      </ul>
    </div>
  );
}
