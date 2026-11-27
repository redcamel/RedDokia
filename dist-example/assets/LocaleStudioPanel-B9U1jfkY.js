function e(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Context Menu &amp; Tooltip Preview</h3>
      <p>
        Right-click this tab header or hover its close button (<code>×</code>)
        after switching locales in the <strong>Locale &amp; i18n</strong> tab.
      </p>
    </div>
  `}var t=(e,t)=>{let n=t;e.innerHTML=`
    <div style="padding: 20px">
      <h3>Runtime Locale &amp; String Overrides</h3>
      <p style="font-size: 13px; opacity: 0.85">Active locale: <code data-locale></code></p>
      <div style="display: flex; gap: 8px; margin-bottom: 14px">
        <button type="button" data-ko>한국어 (ko)</button>
        <button type="button" data-en>English (en)</button>
      </div>
      <ul>
        <li>Right-click any tab header to compare Korean vs. English context menu labels immediately.</li>
        <li>Hover the close button (<code>×</code>) on the sibling tab to verify <code>localeStrings.closeTabTooltip</code> override.</li>
      </ul>
    </div>
  `;let r=e.querySelector(`[data-locale]`);e.querySelector(`[data-ko]`).addEventListener(`click`,()=>{n.controller.setLocale(`ko`),r.textContent=n.controller.getLocale()}),e.querySelector(`[data-en]`).addEventListener(`click`,()=>{n.controller.setLocale(`en`),r.textContent=n.controller.getLocale()});let i=e=>{n=e,r.textContent=e.controller.getLocale()};return i(t),{update:i}};export{e as n,t};