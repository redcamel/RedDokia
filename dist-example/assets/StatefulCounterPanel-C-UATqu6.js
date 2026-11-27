var e=(e,t)=>{let n=t;return e.innerHTML=`
    <div style="padding: 20px">
      <h3>Dock Target</h3>
      <ul>
        <li>Drag <code>Stateful Counter</code> here to verify zero-unmount across splits</li>
        <li>Or detach this right column into a floating window via <code>floatView()</code></li>
      </ul>
      <button type="button" data-float-target>Float "Dock Target"</button>
    </div>
  `,e.querySelector(`[data-float-target]`).addEventListener(`click`,()=>{n.controller.floatView(`dock-target`,{left:140,top:90,width:300,height:200})}),{update:e=>{n=e}}},t=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3>Floating Control</h3>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-float-view>floatView('stateful-canvas')</button>
        <button type="button" data-float-group>floatGroup('rightTopEdgeBar')</button>
      </div>
      <ul data-list></ul>
    </div>
  `;let r=e.querySelector(`[data-float-view]`),i=e.querySelector(`[data-float-group]`),a=e.querySelector(`[data-list]`),o=e=>{n=e;let t=e.layoutState.floatingGroups??[];t.length===0?a.innerHTML=`<li>No active floating windows — click a button above or <code>Alt + Drag</code> a tab</li>`:a.innerHTML=t.map(e=>`
        <li>
          <strong>${e.id}</strong> · [${e.views.join(`, `)}]
          <button type="button" data-redock="${e.id}">Redock</button>
        </li>
      `).join(``)};return o(t),r.addEventListener(`click`,()=>{n.controller.floatView(`stateful-canvas`,{left:60,top:48,width:360,height:250})}),i.addEventListener(`click`,()=>{n.controller.floatGroup(`rightTopEdgeBar`,{left:110,top:80,width:320,height:220})}),a.addEventListener(`click`,e=>{let t=e.target.getAttribute(`data-redock`);t&&n.controller.redockFloatingGroup(t)}),{update:o}},n=(e,t)=>{let n=t,r=1;e.innerHTML=`
    <div style="padding: 20px">
      <h3>Stateful Counter</h3>
      <ul>
        <li>Counter: <strong data-count>1</strong></li>
        <li>Host group: <strong data-group></strong></li>
        <li>Hold <code>Alt</code> while dragging any tab to tear it off into a floating window</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <input
          type="text"
          value="Draft shader parameters..."
          placeholder="Type anything here before floating..."
        />
        <button type="button" data-inc>Increment (+1)</button>
        <button type="button" data-float></button>
      </div>
    </div>
  `;let i=e.querySelector(`[data-count]`),a=e.querySelector(`[data-group]`),o=e.querySelector(`[data-inc]`),s=e.querySelector(`[data-float]`),c=e=>{n=e;let t=(e.layoutState.floatingGroups??[]).find(t=>t.views.includes(e.viewId));i.textContent=String(r),a.textContent=t?`${t.id} (Floating)`:e.groupId??``,s.textContent=t?`Re-Dock to Grid (redockFloatingGroup)`:`Float This Tab (floatView)`};return c(t),o.addEventListener(`click`,()=>{r+=1,c(n)}),s.addEventListener(`click`,()=>{let e=(n.layoutState.floatingGroups??[]).find(e=>e.views.includes(n.viewId));e?n.controller.redockFloatingGroup(e.id):n.controller.floatView(n.viewId,{left:60,top:48,width:360,height:250})}),{update:c}};export{t as n,e as r,n as t};