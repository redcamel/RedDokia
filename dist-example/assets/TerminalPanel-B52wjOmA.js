var e=(e,{width:t,height:n})=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3 data-title>Editor (${Math.round(t)} × ${Math.round(n)}px)</h3>
      <ul>
        <li><strong><code>leftTopEdgeBar: ['explorer', 'search']</code></strong>: pins Explorer &amp; Search to the top-left icon rail</li>
        <li><strong><code>leftBottomEdgeBar: ['git']</code></strong>: pins Source Control to the bottom-left icon rail</li>
        <li><strong><code>rightTopEdgeBar: { children: ['inspector'], collapsed: true }</code></strong>: pins Inspector to the right icon rail in a collapsed state (click the right rail icon to expand)</li>
        <li><strong><code>bottomLeftEdgeBar: { children: ['terminal'], size: 160 }</code></strong>: docks Terminal along the bottom edge with initial height <code>160px</code></li>
      </ul>
    </div>
  `;let r=e.querySelector(`[data-title]`);return{update:({width:e,height:t})=>{r.textContent=`Editor (${Math.round(e)} × ${Math.round(t)}px)`}}},t=(e,{width:t,height:n})=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>Explorer</h3>
      <ul>
        <li>Slot: <code>leftTopEdgeBar</code></li>
        <li data-size>Size: ${Math.round(t)} × ${Math.round(n)}px</li>
        <li>Click the left EdgeBar icon or header minus button to collapse</li>
      </ul>
    </div>
  `;let r=e.querySelector(`[data-size]`);return{update:({width:e,height:t})=>{r.textContent=`Size: ${Math.round(e)} × ${Math.round(t)}px`}}},n=(e,{width:t,height:n})=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>Source Control</h3>
      <ul>
        <li>Slot: <code>leftBottomEdgeBar</code> (badge: <code>3</code>)</li>
        <li data-size>Size: ${Math.round(t)} × ${Math.round(n)}px</li>
        <li>Clicking the active icon on the left EdgeBar rail collapses the panel</li>
      </ul>
    </div>
  `;let r=e.querySelector(`[data-size]`);return{update:({width:e,height:t})=>{r.textContent=`Size: ${Math.round(e)} × ${Math.round(t)}px`}}},r=(e,{width:t,height:n})=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>Inspector</h3>
      <ul>
        <li>Slot: <code>rightTopEdgeBar: { children: ['inspector'], collapsed: true }</code></li>
        <li>Starts collapsed into the right EdgeBar rail until clicked</li>
        <li data-size>Size: ${Math.round(t)} × ${Math.round(n)}px</li>
      </ul>
    </div>
  `;let r=e.querySelector(`[data-size]`);return{update:({width:e,height:t})=>{r.textContent=`Size: ${Math.round(e)} × ${Math.round(t)}px`}}},i=(e,{width:t,height:n})=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>Search</h3>
      <ul>
        <li>Slot: <code>leftTopEdgeBar</code></li>
        <li data-size>Size: ${Math.round(t)} × ${Math.round(n)}px</li>
        <li>Switch between Explorer and Search from the top-left EdgeBar rail</li>
      </ul>
    </div>
  `;let r=e.querySelector(`[data-size]`);return{update:({width:e,height:t})=>{r.textContent=`Size: ${Math.round(e)} × ${Math.round(t)}px`}}},a=(e,{width:t,height:n})=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>Terminal</h3>
      <ul>
        <li>Slot: <code>bottomLeftEdgeBar</code></li>
        <li data-size>Viewport: ${Math.round(t)} × ${Math.round(n)}px</li>
      </ul>
    </div>
  `;let r=e.querySelector(`[data-size]`);return{update:({width:e,height:t})=>{r.textContent=`Viewport: ${Math.round(e)} × ${Math.round(t)}px`}}};export{t as a,n as i,i as n,e as o,r,a as t};