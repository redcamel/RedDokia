import{l as e,u as t}from"./examples-BDUCQebj.js";function n(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Explorer</h3>
      <ul>
        <li>Single-tab group shorthand: <code>['explorer']</code></li>
        <li><code>closable: false</code> hides the tab close (<code>×</code>) button</li>
        <li><code>icon: RedDokiaIcons.FolderTree</code> renders a built-in tab icon</li>
        <li><code>icon: '/favicon.svg'</code> (on <code>Editor A</code>) loads an external SVG path directly</li>
      </ul>
    </div>
  `}var r=Object.values(e);function i(e){let n=r.map(e=>`
      <div
        title="RedDokiaIcons.${e}"
        style="display: flex; align-items: center; gap: 8px; padding: 6px 10px; border: 1px solid var(--rd-border); border-radius: 6px; font-size: 12px;"
      >
        <span style="display: inline-flex; color: var(--rd-accent); flex-shrink: 0;">
          ${t(e,16)}
        </span>
        <code style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${e}</code>
      </div>`).join(``);e.innerHTML=`
    <div style="padding: 20px">
      <h3>Editor A</h3>
      <ul>
        <li>Multi-tab array shorthand: <code>['editor-a', 'editor-b']</code></li>
        <li>Uses a custom SVG path (<code>icon: '/favicon.svg'</code>) for the tab icon</li>
        <li>Click tab headers to switch tabs, or drag any tab header to reorder or split groups</li>
      </ul>

      <h4 style="margin-top: 20px; margin-bottom: 8px">
        Built-in <code>RedDokiaIcons</code> (${r.length})
      </h4>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px;">
        ${n}
      </div>
    </div>
  `}function a(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Editor B</h3>
      <ul>
        <li>Stacked with <code>Editor A</code> in <code>['editor-a', 'editor-b']</code></li>
        <li>Uses a built-in icon constant (<code>icon: RedDokiaIcons.Sparkles</code>)</li>
        <li>Drag this tab header onto another panel or edge to split into a new group</li>
      </ul>
    </div>
  `}function o(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Console</h3>
      <ul>
        <li>Grouped with <code>Problems</code> inside <code>{ children: ['console', 'problems'], activeViewId: 'problems' }</code></li>
      </ul>
    </div>
  `}function s(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Problems</h3>
      <ul>
        <li>Selected initially via <code>activeViewId: 'problems'</code> in <code>{ children: ['console', 'problems'], activeViewId: 'problems' }</code></li>
        <li>Without <code>activeViewId</code>, the first view in <code>children</code> is selected by default</li>
      </ul>
    </div>
  `}export{n as a,i,o as n,a as r,s as t};