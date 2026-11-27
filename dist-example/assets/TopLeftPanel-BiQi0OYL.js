var e=`/**
 * [EN] Upper pane in the left \`type: 'col'\` vertical split (\`['top-left']\`).
 * [KO] 좌측 \`type: 'col'\` 수직 분할의 상단 패널(\`['top-left']\`)입니다.
 */
export default function TopLeftPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Top-Left (col)</h3>
      <ul>
        <li>
          Stacked vertically via{' '}
          <code>{\`{ type: 'col', children: [['top-left'], ['bottom-left']] }\`}</code>
        </li>
        <li>
          Drag the horizontal divider below to resize top vs. bottom height
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};