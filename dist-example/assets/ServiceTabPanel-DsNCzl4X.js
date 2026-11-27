var e=(e,t)=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3 data-title></h3>
      <p>
        Right-click any tab header above to open the extended context menu built
        with <code>getTabContextMenuItems</code>.
      </p>
      <ul>
        <li><strong>Tab ID:</strong> <code data-view-id></code></li>
        <li><strong>Verified Tag:</strong> <code data-verified></code></li>
        <li><strong>Last Context Menu Action:</strong> <code data-last-action></code></li>
      </ul>
      <p style="margin-top: 12px; opacity: 0.8">
        Custom items at the bottom of the right-click menu:
        <strong>Toggle [VERIFIED] Tag</strong> ·
        <strong>Highlight Tab Icon</strong> ·
        <strong>Reset Tab Metadata</strong> (disabled when unmodified).
      </p>
    </div>
  `;let n=e.querySelector(`[data-title]`),r=e.querySelector(`[data-view-id]`),i=e.querySelector(`[data-verified]`),a=e.querySelector(`[data-last-action]`),o=e=>{let t=e.viewSpec?.title??e.viewId,o=t.startsWith(`[VERIFIED] `),s=e.viewSpec?.params?.lastAction||`Right-click a tab header above to run a custom action`;n.textContent=t,r.textContent=e.viewId,i.textContent=o?`ON`:`OFF`,a.textContent=s};return o(t),{update:e=>{o(e)}}};export{e as t};