var e=(e,t)=>{let n=t,r=!1;e.innerHTML=`
    <div style="padding: 20px">
      <h3>Editable Group</h3>
      <p>Try dragging this tab over the right preview panel — drops are blocked while <code>locked: true</code> is active.</p>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-header>Toggle Right Header (HIDDEN)</button>
        <button type="button" data-lock>Toggle Right Lock</button>
      </div>
    </div>
  `;let i=e.querySelector(`[data-header]`),a=e.querySelector(`[data-lock]`);return i.addEventListener(`click`,()=>{let e=!r;r=e,i.textContent=`Toggle Right Header (${e?`SHOWN`:`HIDDEN`})`,n.controller.setGroupOptions(`kiosk-preview`,{showHeader:e})}),a.addEventListener(`click`,()=>{n.controller.toggleGroupLock(`kiosk-preview`)}),{update(e){n=e}}};function t(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Locked &amp; Headerless Preview</h3>
      <ul>
        <li><code>showHeader: false</code> — Hides the tab bar for chromeless kiosk or live preview areas.</li>
        <li><code>locked: true</code> — Blocks incoming tab drops, tab drags, and accidental closes.</li>
      </ul>
    </div>
  `}export{e as n,t};