var e=(e,t)=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>External Drag &amp; Drop</h3>
      <ul>
        <li><strong>Palette Drag</strong>: Grab either <code>⋮⋮ Drag Widget</code> button in the top bar and drop onto any edge or center zone.</li>
        <li><strong>Native / OS Drop</strong>: Drag the dashed <code>📄 Drop File / Asset</code> chip or drop a real file from your OS file explorer.</li>
        <li>Dropped runtime tabs: <strong data-count>0</strong></li>
      </ul>
    </div>
  `;let n=e.querySelector(`[data-count]`),r=e=>{n.textContent=String(Object.keys(e.layoutState.runtimeViews??{}).length)};return r(t),{update:r}},t=(e,t)=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3><span data-title></span> (<code data-id></code>)</h3>
      <ul>
        <li>Source: <strong data-source></strong></li>
        <li>Kind: <strong data-kind></strong></li>
        <li>Label: <strong data-label></strong></li>
        <li data-size-row style="display: none">Size: <strong data-size></strong></li>
      </ul>
      <pre data-json></pre>
    </div>
  `;let n=e.querySelector(`[data-title]`),r=e.querySelector(`[data-id]`),i=e.querySelector(`[data-source]`),a=e.querySelector(`[data-kind]`),o=e.querySelector(`[data-label]`),s=e.querySelector(`[data-size-row]`),c=e.querySelector(`[data-size]`),l=e.querySelector(`[data-json]`),u=e=>{let t=e.params??{};n.textContent=e.viewSpec?.title??e.viewId,r.textContent=e.viewId,i.textContent=String(t.source??`Unknown`),a.textContent=String(t.kind??`Widget`),o.textContent=String(t.label??e.viewId),t.sizeKb===void 0?s.style.display=`none`:(s.style.display=``,c.textContent=`${String(t.sizeKb)} KB`),l.textContent=JSON.stringify(t,null,2)};return u(t),{update:u}};export{e as n,t};