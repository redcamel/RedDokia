export default function EditorAPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Editor A</h3>
      <ul>
        <li>
          Multi-tab array shorthand: <code>{`['editor-a', 'editor-b']`}</code>
        </li>
        <li>
          Uses a custom SVG path (<code>icon: &apos;/favicon.svg&apos;</code>)
          for the tab icon
        </li>
        <li>
          Click tab headers to switch tabs, or drag any tab header to reorder or
          split groups
        </li>
      </ul>
    </div>
  );
}
