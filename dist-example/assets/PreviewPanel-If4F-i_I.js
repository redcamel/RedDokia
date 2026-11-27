var e=`/**
 * [EN] Second panel in \`contents: { children: [['explorer'], ['preview']] }\`.
 * [KO] \`contents: { children: [['explorer'], ['preview']] }\`의 두 번째 패널입니다.
 */
export default function PreviewPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Preview ✨</h3>
      <ul>
        <li>
          Each <code>{\`['view-id']\`}</code> entry in <code>children</code>{' '}
          creates a tab group inside <code>contents</code>
        </li>
        <li>
          Drop any tab onto the 5-zone guide (top, bottom, left, right, center)
          to split or merge tabs
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};