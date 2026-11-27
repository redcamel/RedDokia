var e=(e,t)=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3 style="margin-top: 0">Live HiDPI Canvas — <span data-state></span></h3>
      <p style="font-size: 13px; opacity: 0.85; margin: 0 0 12px">
        Viewport: <strong data-vp></strong> ·
        Canvas: <strong data-cs></strong> ·
        Frames: <strong data-frames>0</strong>
      </p>
      <canvas data-canvas style="display: block; border-radius: 6px; border: 1px solid var(--rd-border)"></canvas>
    </div>
  `;let n=e.querySelector(`[data-state]`),r=e.querySelector(`[data-vp]`),i=e.querySelector(`[data-cs]`),a=e.querySelector(`[data-frames]`),o=e.querySelector(`[data-canvas]`),s=o.getContext(`2d`),c=120,l=120,u=window.devicePixelRatio||1,d=!1,f=0,p=0,m=0,h=()=>{if(!s)return;let e=l*.5,t=Math.max(14,l*.24);s.setTransform(u,0,0,u,0,0),s.fillStyle=`#0f1218`,s.fillRect(0,0,c,l),s.strokeStyle=`rgba(255, 255, 255, 0.06)`,s.lineWidth=1;for(let e=40;e<c;e+=40)s.beginPath(),s.moveTo(e,0),s.lineTo(e,l),s.stroke();s.beginPath(),s.moveTo(0,e),s.lineTo(c,e),s.stroke(),s.strokeStyle=`#3b82f6`,s.lineWidth=2,s.beginPath();for(let n=0;n<=c;n+=4){let r=e+Math.sin(n*.025+f)*t;n===0?s.moveTo(n,r):s.lineTo(n,r)}s.stroke(),s.strokeStyle=`#10b981`,s.lineWidth=1.5,s.beginPath();for(let n=0;n<=c;n+=4){let r=e+Math.cos(n*.018-f*1.3)*(t*.6);n===0?s.moveTo(n,r):s.lineTo(n,r)}s.stroke()},g=()=>{d&&(f+=.04,p+=1,h(),p&7||(a.textContent=String(p)),m=requestAnimationFrame(g))},_=e=>{let t=Math.max(120,Math.floor(e.width-40)),a=Math.max(120,Math.floor(e.height-130)),s=e.isActive&&e.visible!==!1;r.textContent=`${Math.round(e.width)} × ${Math.round(e.height)}px`,i.textContent=`${t} × ${a}px`,n.textContent=s?`RUNNING`:`PAUSED`,n.style.color=s?`#10b981`:`#f59e0b`,(t!==c||a!==l)&&(c=t,l=a,u=window.devicePixelRatio||1,o.width=Math.floor(c*u),o.height=Math.floor(l*u),o.style.width=`${c}px`,o.style.height=`${l}px`,h()),s&&!d?(d=!0,m=requestAnimationFrame(g)):!s&&d&&(d=!1,cancelAnimationFrame(m))};return _(t),{update:_,unmount(){d=!1,cancelAnimationFrame(m)}}},t=(e,t)=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>Visibility Pause Test</h3>
      <ul>
        <li>While this tab is active, <code>Live Canvas</code> receives <code>isActive: false</code> and pauses its <code>requestAnimationFrame</code> loop automatically.</li>
        <li>Switch back to <strong>Live Canvas</strong> to confirm the wave resumes from the exact paused frame without remounting.</li>
        <li>Current panel size: <strong data-size></strong></li>
      </ul>
    </div>
  `;let n=e.querySelector(`[data-size]`),r=e=>{n.textContent=`${Math.round(e.width)} × ${Math.round(e.height)}px`};return r(t),{update:r}},n=(e,t)=>{e.innerHTML=`
    <div style="padding: 20px">
      <h3>Geometry Monitor</h3>
      <p style="font-size: 13px; opacity: 0.85">
        Drag the divider between groups to inspect real-time
        <code>width</code> / <code>height</code> updates and
        <code>onViewResize</code> callbacks.
      </p>
      <ul data-list></ul>
    </div>
  `;let n=e.querySelector(`[data-list]`),r=e=>{let t=Object.entries(e.geometry.viewRects),r=`<li>This panel: <strong>${Math.round(e.width)} × ${Math.round(e.height)}px</strong></li>`;for(let e=0;e<t.length;e++){let[n,i]=t[e];r+=`<li><code>${n}</code>: ${Math.round(i.width)} × ${Math.round(i.height)}px (${i.visible?`visible`:`hidden`})</li>`}n.innerHTML=r};return r(t),{update:r}};export{t as n,e as r,n as t};