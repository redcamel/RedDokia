var e=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3>Persistence Studio</h3>
      <ul>
        <li><code>storageKey="reddokia-tutorial-persistence-v1"</code> auto-saves to <code>localStorage</code></li>
        <li data-status>Auto-saved via storageKey="reddokia-tutorial-persistence-v1".</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-export>Export JSON</button>
        <button type="button" data-import>Import JSON</button>
        <button type="button" data-reset>Reset Layout</button>
      </div>
      <textarea
        data-textarea
        rows="6"
        placeholder='Click "Export JSON" to inspect serialized layout state...'
        style="width: 100%; box-sizing: border-box; margin-top: 10px"
      ></textarea>
    </div>
  `;let r=e.querySelector(`[data-export]`),i=e.querySelector(`[data-import]`),a=e.querySelector(`[data-reset]`),o=e.querySelector(`[data-status]`),s=e.querySelector(`[data-textarea]`),c=e=>{n=e};return c(t),r.addEventListener(`click`,()=>{let e=n.controller.exportLayoutJson();s.value=e,o.textContent=`Exported ${e.length} chars. Move tabs, then click Import!`}),i.addEventListener(`click`,()=>{let e=s.value.trim();if(!e){o.textContent=`Click "Export JSON" first to capture a snapshot.`;return}let t=n.controller.importLayoutJson(e);o.textContent=t?`Restored snapshot via importLayoutJson()!`:`Invalid JSON.`}),a.addEventListener(`click`,()=>{n.controller.resetLayout()}),{update:c}},t=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3><span data-title></span> (<code data-group></code>)</h3>
      <ul>
        <li>Drag this tab, resize splitters, or click below to record a layout snapshot in the Undo stack</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-split>Split Vertical</button>
        <button type="button" data-move>Float Tab</button>
      </div>
    </div>
  `;let r=e.querySelector(`[data-title]`),i=e.querySelector(`[data-group]`),a=e.querySelector(`[data-split]`),o=e.querySelector(`[data-move]`),s=e=>{n=e,r.textContent=e.viewSpec?.title??e.viewId,i.textContent=e.groupId??``};return s(t),a.addEventListener(`click`,()=>{n.groupId&&n.controller.splitGroup(n.groupId,`vertical`)}),o.addEventListener(`click`,()=>{n.controller.floatView(n.viewId)}),{update:s}};export{e as n,t};