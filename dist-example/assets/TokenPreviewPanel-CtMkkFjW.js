var e=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3>Built-in Theme &amp; Brand Tokens</h3>
      <p style="font-size: 13px; opacity: 0.85">Active theme: <code data-theme></code></p>
      <div style="display: flex; gap: 8px; margin-bottom: 14px">
        <button type="button" data-dark>Dark Theme</button>
        <button type="button" data-light>Light Theme</button>
      </div>
      <p style="font-size: 12.5px; opacity: 0.8">
        <code>customTheme</code> overrides individual CSS variables such as
        <code>accent: '#6366f1'</code> and <code>islandRadius: '10px'</code> on top of the active theme.
      </p>
    </div>
  `;let r=e.querySelector(`[data-theme]`);e.querySelector(`[data-dark]`).addEventListener(`click`,()=>{n.controller.setTheme(`dark`)}),e.querySelector(`[data-light]`).addEventListener(`click`,()=>{n.controller.setTheme(`light`)});let i=e=>{n=e,r.textContent=e.layoutState.themeId};return i(t),{update:i}},t=[{name:`--rd-shell-bg`,label:`Shell Backdrop`},{name:`--rd-panel-bg`,label:`Side Panel Surface`},{name:`--rd-editor-bg`,label:`Contents Surface`},{name:`--rd-group-header-bg`,label:`Tab Header Bar`},{name:`--rd-accent`,label:`Brand Accent`},{name:`--rd-border`,label:`Border Divider`}];function n(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Live CSS Design Tokens</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px">
        ${t.map(e=>`
      <div style="padding: 10px; border-radius: 8px; border: 1px solid var(--rd-border); background: var(--rd-panel-bg)">
        <div style="height: 28px; border-radius: 5px; margin-bottom: 8px; background: var(${e.name}); border: 1px solid var(--rd-border)"></div>
        <div style="font-size: 12px; font-weight: 600">${e.label}</div>
        <code style="font-size: 11px; opacity: 0.8">${e.name}</code>
      </div>
    `).join(``)}
      </div>
    </div>
  `}export{e as n,n as t};