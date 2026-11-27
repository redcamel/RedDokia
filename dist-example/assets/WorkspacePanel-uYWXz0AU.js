var e=`import type { RedDokiaViewMountHandler } from 'reddokia';

const WorkspacePanel: RedDokiaViewMountHandler = (container, initialCtx) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'padding:16px;font-size:13px;line-height:1.6;';
  const titleEl = document.createElement('h3');
  titleEl.style.margin = '0 0 8px';
  const descEl = document.createElement('p');
  descEl.style.cssText = 'margin:0;opacity:0.8;';
  wrap.append(titleEl, descEl);
  container.appendChild(wrap);

  const sync = (ctx: typeof initialCtx) => {
    titleEl.textContent = ctx.viewSpec?.title || ctx.viewId;
    descEl.textContent = \`Use the custom + and ◫ buttons in the group header bar (groupId: \${ctx.groupId}) injected via renderGroupActions.\`;
  };
  sync(initialCtx);
  return { update: sync, unmount: () => wrap.remove() };
};

export default WorkspacePanel;
`;export{e as default};