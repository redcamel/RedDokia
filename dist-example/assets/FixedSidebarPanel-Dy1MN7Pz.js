var e=`/**
 * [EN] First group in \`contents\` configured with \`fixed: true\`, \`size: 220\`, \`minSize: 170\`, and \`maxSize: 320\`.
 * [KO] \`contents\` 내에서 \`fixed: true\`, \`size: 220\`, \`minSize: 170\`, \`maxSize: 320\`이 적용된 고정 폭 그룹입니다.
 */
export default function FixedSidebarPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Fixed Width Group</h3>
      <ul>
        <li>
          <code>fixed: true</code> — Locks pixel width (<code>220px</code>) when
          the browser window resizes
        </li>
        <li>
          <code>minSize: 170</code> · <code>maxSize: 320</code> — Clamps manual
          divider drag range
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};