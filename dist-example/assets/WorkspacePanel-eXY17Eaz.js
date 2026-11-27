var e=(e,{width:t,height:n,layoutState:r})=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3 data-title>Editor (${Math.round(t)} × ${Math.round(n)}px)</h3>
      <ul>
        <li><code>topBar: { logoText: 'RD', title: 'RedDokia Studio', menus: topBarMenus, renderRight: TopBarRight }</code></li>
        <li><code>statusBar: { renderRight: StatusBarRight }</code> (active theme: <code data-theme-label>Theme: ${r.themeId}</code>)</li>
      </ul>
    </div>
  `;let i=e.querySelector(`[data-title]`),a=e.querySelector(`[data-theme-label]`);return{update:({width:e,height:t,layoutState:n})=>{i.textContent=`Editor (${Math.round(e)} × ${Math.round(t)}px)`,a.textContent=`Theme: ${n.themeId}`}}},t=(e,{width:t,height:n})=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>Workspace</h3>
      <ul>
        <li data-size>Size: ${Math.round(t)} × ${Math.round(n)}px</li>
        <li>Synced with left EdgeBar rail and StatusBar</li>
      </ul>
    </div>
  `;let r=e.querySelector(`[data-size]`);return{update:({width:e,height:t})=>{r.textContent=`Size: ${Math.round(e)} × ${Math.round(t)}px`}}};export{e as n,t};