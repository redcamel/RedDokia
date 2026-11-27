var e=`/**
 * [EN] Lower pane in the left \`type: 'col'\` vertical split (\`['bottom-left']\`).
 * [KO] 좌측 \`type: 'col'\` 수직 분할의 하단 패널(\`['bottom-left']\`)입니다.
 */
export default function BottomLeftPanel(container: HTMLElement) {
  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Bottom-Left (col)</h3>
      <ul>
        <li>Second child in the left <code>type: 'col'</code> branch</li>
        <li>Double-click any divider to equalize sibling sizes 50:50</li>
      </ul>
    </div>
  \`;
}
`;export{e as default};