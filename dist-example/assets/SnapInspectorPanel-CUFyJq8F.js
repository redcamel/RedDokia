function e(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Fixed Width Group</h3>
      <ul>
        <li><code>fixed: true</code> — Locks pixel width (<code>220px</code>) when the browser window resizes</li>
        <li><code>minSize: 170</code> · <code>maxSize: 320</code> — Clamps manual divider drag range</li>
      </ul>
    </div>
  `}function t(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Elastic Group</h3>
      <ul>
        <li><code>minSize: 260</code> — Enforces a 260px minimum width floor</li>
        <li>Flexibly absorbs browser window resize changes while the <code>fixed: true</code> group stays locked at 220px</li>
      </ul>
    </div>
  `}var n=(e,t)=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>Snap Collapse Group</h3>
      <ul>
        <li>Current width: <strong data-w></strong> (bounds: <code>180px ~ 360px</code>)</li>
        <li><code>snap: true</code> — Drag the left divider past <strong>180px</strong> toward the right edge (under 90px) to snap-collapse this group shut.</li>
      </ul>
    </div>
  `;let n=e.querySelector(`[data-w]`),r=e=>{n.textContent=`${Math.round(e.width)}px`};return r(t),{update:r}};export{t as n,e as r,n as t};