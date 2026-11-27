var e=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3><span data-title></span> (<code data-id></code>)</h3>
      <ul>
        <li><code>params.entityName</code>: <strong data-name></strong></li>
        <li><code>params.hp</code>: <strong data-hp></strong></li>
      </ul>
      <pre data-params></pre>
      <button type="button" data-dirty></button>
    </div>
  `;let r=e.querySelector(`[data-title]`),i=e.querySelector(`[data-id]`),a=e.querySelector(`[data-name]`),o=e.querySelector(`[data-hp]`),s=e.querySelector(`[data-params]`),c=e.querySelector(`[data-dirty]`),l=e=>{n=e,r.textContent=e.viewSpec?.title??e.viewId,i.textContent=e.viewId,a.textContent=String(e.params?.entityName??`UnknownEntity`),o.textContent=String(e.params?.hp??100),s.textContent=JSON.stringify(e.params??{},null,2),c.textContent=`Dirty: ${e.viewSpec?.dirty?`ON`:`OFF`}`};return l(t),c.addEventListener(`click`,()=>{n.controller.setViewDirty(n.viewId,!n.viewSpec?.dirty)}),{update:l}},t=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3>Inspector</h3>
      <ul>
        <li><code>activeGroupId</code>: <strong data-active></strong></li>
        <li>Group focused: <strong data-focused></strong></li>
        <li>Use the external <code>&lt;header&gt;</code> toolbar or the button below to control group focus.</li>
      </ul>
      <button type="button" data-focus-contents>Focus Contents</button>
    </div>
  `;let r=e.querySelector(`[data-active]`),i=e.querySelector(`[data-focused]`),a=e.querySelector(`[data-focus-contents]`),o=e=>{n=e,r.textContent=e.layoutState.activeGroupId,i.textContent=e.layoutState.activeGroupId===e.groupId?`YES`:`NO`};return o(t),a.addEventListener(`click`,()=>{n.controller.openView(`entity-template`,{targetGroupId:`contents`})}),{update:o}},n=(e,t)=>{let n=t,r=2;e.innerHTML=`
    <div style="padding: 20px">
      <h3>Spawner</h3>
      <ul>
        <li>Fixed ID: click <code>Dragon Boss</code> again to focus the existing tab instead of duplicating it</li>
        <li>Dynamic clone: spawn unique views from <code>entity-template</code> with custom <code>params</code></li>
        <li>Active runtime views: <strong data-count>0</strong></li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-player>Open / Focus PlayerRig</button>
        <button type="button" data-dragon>Open / Focus Dragon Boss</button>
        <button type="button" data-spawn></button>
        <button type="button" data-max-center>Maximize Contents</button>
      </div>
    </div>
  `;let i=e.querySelector(`[data-player]`),a=e.querySelector(`[data-dragon]`),o=e.querySelector(`[data-spawn]`),s=e.querySelector(`[data-max-center]`),c=e.querySelector(`[data-count]`),l=e=>{n=e,o.textContent=`+ Spawn Entity Detail #${r}`,c.textContent=String(Object.keys(e.layoutState.runtimeViews??{}).length)};return l(t),i.addEventListener(`click`,()=>{n.controller.openView(`entity-template`,{targetGroupId:`contents`})}),a.addEventListener(`click`,()=>{n.controller.openView(`entity-dragon`,{templateId:`entity-template`,targetGroupId:`contents`,title:`Dragon Boss`,badge:`BOSS`,params:{entityName:`DragonBoss`,hp:950}})}),o.addEventListener(`click`,()=>{let e=r++;n.controller.openView(`entity-custom-${e}`,{templateId:`entity-template`,targetGroupId:`contents`,title:`Entity Detail #${e}`,params:{entityName:`ScoutDrone_${e}`,hp:80+e*25}}),l(n)}),s.addEventListener(`click`,()=>{n.controller.toggleMaximizeGroup(`contents`)}),{update:l}};export{t as n,e as r,n as t};