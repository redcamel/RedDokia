var e=e=>{let t=1;e.innerHTML=`
    <div style="padding: 20px">
      <h3>Monitor A</h3>
      <ul>
        <li>Live counter: <strong data-count>1</strong></li>
        <li>State stays intact when popped out via <code>popoutView()</code> and docked back</li>
      </ul>
      <button type="button" data-inc>Increment (+1) — Preserved Across OS Window</button>
    </div>
  `;let n=e.querySelector(`[data-count]`);e.querySelector(`[data-inc]`).addEventListener(`click`,()=>{t+=1,n.textContent=String(t)})},t=e=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>Monitor B</h3>
      <ul>
        <li>Included when <code>popoutGroup('rightTopEdgeBar')</code> launches a multi-tab OS popout window</li>
      </ul>
    </div>
  `},n=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3>Pop Control</h3>
      <ul>
        <li>Detach tabs or groups into native OS browser windows via <code>window.open</code> while preserving component state</li>
        <li>Popped-out views: <strong data-status>[none]</strong></li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-pop-view>popoutView('monitor-a', { width: 540, height: 380 })</button>
        <button type="button" data-pop-group>popoutGroup('rightTopEdgeBar', { width: 620, height: 420 })</button>
        <button type="button" data-dock-back>dockBackPopoutView('monitor-a')</button>
      </div>
    </div>
  `;let r=e.querySelector(`[data-pop-view]`),i=e.querySelector(`[data-pop-group]`),a=e.querySelector(`[data-dock-back]`),o=e.querySelector(`[data-status]`),s=e=>{n=e;let t=e.controller.getPopoutViewIds();o.textContent=`[${t.length>0?t.join(`, `):`none`}]`};return s(t),r.addEventListener(`click`,()=>{n.controller.popoutView(`monitor-a`,{width:540,height:380})}),i.addEventListener(`click`,()=>{n.controller.popoutGroup(`rightTopEdgeBar`,{width:620,height:420})}),a.addEventListener(`click`,()=>{n.controller.dockBackPopoutView(`monitor-a`)}),{update:s}};export{t as n,e as r,n as t};