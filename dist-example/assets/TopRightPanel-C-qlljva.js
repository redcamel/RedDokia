var e=`/**
 * [EN] First pane in the right \`type: 'row'\` horizontal split (\`['top-right']\`).
 * [KO] 우측 \`type: 'row'\` 수평 분할의 첫 번째 패널(\`['top-right']\`)입니다.
 */
export default function TopRightPanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Left-Right A (row)</h3>
      <ul>
        <li>
          Placed side by side via{' '}
          <code>{\`{ type: 'row', children: [['top-right'], ['bottom-right']] }\`}</code>
        </li>
        <li>
          Since <code>&apos;row&apos;</code> is the default split direction,{' '}
          <code>type</code> can also be omitted
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};