var e=`export default function ExplorerPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Explorer</h3>
      <ul>
        <li>
          Single-tab group shorthand: <code>{\`['explorer']\`}</code>
        </li>
        <li>
          <code>closable: false</code> hides the tab close (<code>×</code>)
          button
        </li>
        <li>
          <code>icon: RedDokiaIcons.FolderTree</code> renders a built-in tab icon
        </li>
        <li>
          <code>icon: &apos;/favicon.svg&apos;</code> (on <code>Editor A</code>)
          loads an external SVG path directly
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};