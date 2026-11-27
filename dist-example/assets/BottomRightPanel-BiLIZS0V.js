function e(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Top-Left (col)</h3>
      <ul>
        <li>Stacked vertically via <code>{ type: 'col', children: [['top-left'], ['bottom-left']] }</code></li>
        <li>Drag the horizontal divider below to resize top vs. bottom height</li>
      </ul>
    </div>
  `}function t(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Bottom-Left (col)</h3>
      <ul>
        <li>Second child in the left <code>type: 'col'</code> branch</li>
        <li>Double-click any divider to equalize sibling sizes 50:50</li>
      </ul>
    </div>
  `}function n(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Left-Right A (row)</h3>
      <ul>
        <li>Placed side by side via <code>{ type: 'row', children: [['top-right'], ['bottom-right']] }</code></li>
        <li>Since <code>'row'</code> is the default split direction, <code>type</code> can also be omitted</li>
      </ul>
    </div>
  `}function r(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Left-Right B (row)</h3>
      <ul>
        <li>Second child in the right <code>type: 'row'</code> branch</li>
        <li>Double-click any divider to reset its split ratio to 50:50</li>
      </ul>
    </div>
  `}export{e as i,n,t as r,r as t};