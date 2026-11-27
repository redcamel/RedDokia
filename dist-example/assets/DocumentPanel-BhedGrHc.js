var e=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3 data-title></h3>
      <p>Close all tabs in this <code>contents</code> group to trigger <code>renderEmptyContents</code>.</p>
      <button type="button" data-close-all>Close All Tabs</button>
    </div>
  `;let r=e.querySelector(`[data-title]`),i=e.querySelector(`[data-close-all]`),a=e=>{n=e,r.textContent=e.viewSpec?.title??e.viewId};return a(t),i.addEventListener(`click`,()=>{n.controller.closeAllViews()}),{update:a}};export{e as t};