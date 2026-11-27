var e=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3 data-title></h3>
      <ul>
        <li data-pin-item></li>
        <li data-dirty-item></li>
        <li><code>closeSavedViews(groupId)</code> — Closes clean tabs while protecting <code>pinned</code> and <code>dirty</code> tabs</li>
      </ul>

      <div style="font-size: 12px; font-weight: 600; opacity: 0.75; margin-bottom: 6px">1. Tab Metadata State</div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px">
        <button type="button" data-toggle-pin></button>
        <button type="button" data-toggle-dirty></button>
        <button type="button" data-inc-badge></button>
      </div>

      <div style="font-size: 12px; font-weight: 600; opacity: 0.75; margin-bottom: 6px">2. Bulk Close Actions</div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-close-saved>
          Close Saved Tabs (closeSavedViews)
        </button>
        <button type="button" data-close-others>
          Close Others (closeOtherViews)
        </button>
        <button type="button" data-reopen-all>
          Reopen All Tabs
        </button>
      </div>
    </div>
  `;let r=e.querySelector(`[data-title]`),i=e.querySelector(`[data-pin-item]`),a=e.querySelector(`[data-dirty-item]`),o=e.querySelector(`[data-toggle-pin]`),s=e.querySelector(`[data-toggle-dirty]`),c=e.querySelector(`[data-inc-badge]`),l=e.querySelector(`[data-close-saved]`),u=e.querySelector(`[data-close-others]`),d=e.querySelector(`[data-reopen-all]`);o.addEventListener(`click`,()=>{n.controller.togglePinView(n.viewId)}),s.addEventListener(`click`,()=>{let e=!!n.viewSpec?.dirty;n.controller.setViewDirty(n.viewId,!e)}),c.addEventListener(`click`,()=>{let e=Number(n.viewSpec?.badge??0)+1;n.controller.updateView(n.viewId,{badge:e})}),l.addEventListener(`click`,()=>{n.controller.closeSavedViews(n.groupId??`contents`)}),u.addEventListener(`click`,()=>{n.controller.closeOtherViews(n.groupId??`contents`,n.viewId)}),d.addEventListener(`click`,()=>{n.controller.resetLayout()});let f=e=>{n=e;let t=!!e.viewSpec?.pinned,l=!!e.viewSpec?.dirty,u=e.viewSpec?.badge;r.textContent=e.viewSpec?.title??e.viewId,i.innerHTML=`<code>pinned: ${String(t)}</code> — Anchors the tab on the left of the tab bar`,a.innerHTML=`<code>dirty: ${String(l)}</code> — Displays an unsaved indicator dot (<code>●</code>)${u===void 0?``:` · <code>badge: ${String(u)}</code>`}`,o.textContent=`Toggle Pin (${e.viewId})`,s.textContent=`Toggle Dirty (${e.viewId})`,c.textContent=`+1 Badge (${e.viewId})`};return f(t),{update:e=>{f(e)}}};export{e as t};