function e(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Explorer 👋</h3>
      <ul>
        <li>Placed via <code>contents: { children: [['explorer'], ['preview']] }</code></li>
        <li>For a single unsplit group, use the shortest shorthand: <code>contents: ['explorer', 'preview']</code></li>
        <li>Omitting <code>title</code> in <code>views</code> auto-formats <code>id</code> into the tab title (<code>'explorer'</code> → <code>'Explorer'</code>)</li>
        <li><code>type</code> defaults to <code>'row'</code> (horizontal left-to-right split) when omitted</li>
        <li>Drag the center divider to resize, or drag any tab header to rearrange</li>
      </ul>
    </div>
  `}function t(e){e.innerHTML=`
    <div style="padding: 20px">
      <h3>Preview ✨</h3>
      <ul>
        <li>Each <code>['view-id']</code> entry in <code>children</code> creates a tab group inside <code>contents</code></li>
        <li>Drop any tab onto the 5-zone guide (top, bottom, left, right, center) to split or merge tabs</li>
      </ul>
    </div>
  `}export{e as n,t};