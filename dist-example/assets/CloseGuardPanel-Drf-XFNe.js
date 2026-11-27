var e=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3 data-title></h3>
      <ul>
        <li data-dirty-item></li>
        <li><code>onBeforeCloseView</code> returns a <code>Promise&lt;boolean&gt;</code> before closing the tab</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-toggle-dirty></button>
        <button type="button" data-close-btn>
          Attempt Close Tab
        </button>
        <button type="button" data-reopen-btn>
          Reopen All
        </button>
      </div>
    </div>
  `;let r=e.querySelector(`[data-title]`),i=e.querySelector(`[data-dirty-item]`),a=e.querySelector(`[data-toggle-dirty]`),o=e.querySelector(`[data-close-btn]`),s=e.querySelector(`[data-reopen-btn]`);a.addEventListener(`click`,()=>{let e=!!n.viewSpec?.dirty;n.controller.setViewDirty(n.viewId,!e)}),o.addEventListener(`click`,()=>{n.controller.closeView(n.viewId)}),s.addEventListener(`click`,()=>{n.controller.resetLayout()});let c=e=>{n=e;let t=!!e.viewSpec?.dirty;r.textContent=e.viewSpec?.title??e.viewId,i.innerHTML=`<code>dirty: ${String(t)}</code> — ${t?`Protected by async close modal`:`Closes immediately`}`,a.textContent=`Toggle Dirty (${t?`Mark Saved`:`Mark Unsaved`})`};return c(t),{update:e=>{c(e)}}};export{e as t};