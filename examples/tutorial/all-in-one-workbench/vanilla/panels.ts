import type { RedDokiaViewMountHandler } from 'reddokia';

const FILES = [
  { id: 'editor-app', name: 'App.tsx', code: 'export function App() {\n  return <Workbench />;\n}\n' },
  { id: 'file-scene', name: 'Scene.wgsl', code: '@fragment\nfn main() -> @location(0) vec4<f32> {\n  return vec4(0.2, 0.6, 1.0, 1.0);\n}\n' },
  { id: 'file-theme', name: 'Theme.css', code: ':root {\n  --accent: #6366f1;\n}\n' },
  { id: 'file-readme', name: 'README.md', code: '# RedDokia Studio\nDrag any file onto the grid to dock in 5 directions.\n' },
];

export const ExplorerPanel: RedDokiaViewMountHandler = (container, { controller }) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'padding:12px;font-size:13px;display:flex;flex-direction:column;gap:6px;';
  const hint = document.createElement('div');
  hint.style.cssText = 'opacity:0.7;font-size:11px;margin-bottom:2px;';
  hint.textContent = 'Click to open · Drag to dock (startExternalDrag)';
  wrap.appendChild(hint);

  for (const file of FILES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('data-testid', `explorer-item-${file.id}`);
    btn.style.cssText = 'text-align:left;padding:6px 8px;border-radius:6px;cursor:grab;';
    btn.textContent = `⋮⋮ ${file.name}`;
    btn.addEventListener('click', () => {
      controller.openView(file.id, {
        templateId: 'editor-app',
        targetGroupId: 'contents',
        title: file.name,
        params: { filename: file.name, code: file.code },
      });
    });
    btn.addEventListener('pointerdown', (e) => {
      controller.startExternalDrag(e, {
        viewId: file.id,
        templateId: 'editor-app',
        title: file.name,
        params: { filename: file.name, code: file.code },
      });
    });
    wrap.appendChild(btn);
  }
  container.appendChild(wrap);
  return () => { wrap.remove(); };
};

export const EditorPanel: RedDokiaViewMountHandler<{ filename?: string; code?: string }> = (
  container,
  initialCtx
) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'height:100%;display:flex;flex-direction:column;padding:12px;gap:8px;box-sizing:border-box;';
  const bar = document.createElement('div');
  bar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;';
  const titleEl = document.createElement('strong');
  titleEl.style.fontSize = '13px';
  const saveBtn = document.createElement('button');
  saveBtn.type = 'button';
  saveBtn.textContent = 'Save';
  bar.append(titleEl, saveBtn);

  const area = document.createElement('textarea');
  area.setAttribute('data-testid', `editor-textarea-${initialCtx.viewId}`);
  area.value = initialCtx.params?.code ?? 'export function App() {\n  return <RedDokia />;\n}\n';
  area.style.cssText = 'flex:1;width:100%;resize:none;font-family:monospace;font-size:12px;padding:10px;border-radius:6px;background:rgba(0,0,0,0.2);color:inherit;border:1px solid var(--rd-border);box-sizing:border-box;';

  let curCtx = initialCtx;
  const sync = (ctx: typeof initialCtx) => {
    curCtx = ctx;
    const isDirty = Boolean(ctx.viewSpec?.dirty);
    titleEl.textContent = `${ctx.params?.filename || ctx.viewSpec?.title || ctx.viewId}${isDirty ? ' (unsaved)' : ''}`;
    saveBtn.disabled = !isDirty;
  };
  saveBtn.addEventListener('click', () => curCtx.controller.updateView(curCtx.viewId, { dirty: false }));
  area.addEventListener('input', () => {
    if (!curCtx.viewSpec?.dirty) curCtx.controller.updateView(curCtx.viewId, { dirty: true });
  });

  sync(initialCtx);
  wrap.append(bar, area);
  container.appendChild(wrap);
  return { update: sync, unmount: () => wrap.remove() };
};

export const PreviewPanel: RedDokiaViewMountHandler = (container, initialCtx) => {
  let count = 0;
  const wrap = document.createElement('div');
  wrap.style.cssText = 'padding:14px;display:flex;flex-direction:column;gap:10px;';
  const info = document.createElement('div');
  info.style.cssText = 'font-size:12px;opacity:0.75;';
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;align-items:center;gap:10px;';
  const countBtn = document.createElement('button');
  countBtn.type = 'button';
  countBtn.textContent = 'Count: 0';
  countBtn.addEventListener('click', () => { count += 1; countBtn.textContent = `Count: ${count}`; });
  const floatBtn = document.createElement('button');
  floatBtn.type = 'button';
  floatBtn.textContent = 'Float';
  floatBtn.addEventListener('click', () => initialCtx.controller.floatView(initialCtx.viewId));
  const popBtn = document.createElement('button');
  popBtn.type = 'button';
  popBtn.textContent = 'Pop-out';
  popBtn.addEventListener('click', () => initialCtx.controller.popoutView(initialCtx.viewId));
  row.append(countBtn, floatBtn, popBtn);
  wrap.append(info, row);
  container.appendChild(wrap);

  const sync = (ctx: typeof initialCtx) => {
    info.textContent = `Zero-Unmount Keep-Alive Preview (${Math.round(ctx.width)} × ${Math.round(ctx.height)}px)`;
  };
  sync(initialCtx);
  return { update: sync, unmount: () => wrap.remove() };
};

export const InspectorPanel: RedDokiaViewMountHandler = (container, initialCtx) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'padding:12px;font-size:13px;display:flex;flex-direction:column;gap:8px;';
  const info = document.createElement('div');
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;';
  const b1 = document.createElement('button');
  b1.type = 'button';
  b1.textContent = 'Badge: 3';
  b1.addEventListener('click', () => initialCtx.controller.updateView('editor-app', { badge: '3' }));
  const b2 = document.createElement('button');
  b2.type = 'button';
  b2.textContent = 'Clear Badge';
  b2.addEventListener('click', () => initialCtx.controller.updateView('editor-app', { badge: undefined }));
  const b3 = document.createElement('button');
  b3.type = 'button';
  b3.textContent = 'Toggle Pin';
  b3.addEventListener('click', () => initialCtx.controller.togglePinView('editor-app'));
  row.append(b1, b2, b3);
  wrap.append(info, row);
  container.appendChild(wrap);

  const sync = (ctx: typeof initialCtx) => {
    info.textContent = `Active Group: ${ctx.layoutState.activeGroupId} · Theme: ${ctx.layoutState.themeId}`;
  };
  sync(initialCtx);
  return { update: sync, unmount: () => wrap.remove() };
};

export const ConsolePanel: RedDokiaViewMountHandler = (container, initialCtx) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'padding:8px 12px;font-family:monospace;font-size:12px;opacity:0.85;';
  container.appendChild(wrap);
  const sync = (ctx: typeof initialCtx) => {
    const fl = ctx.layoutState.floatingGroups?.length || 0;
    wrap.textContent = `[ready] theme=${ctx.layoutState.themeId} · activeGroup=${ctx.layoutState.activeGroupId} · floating=${fl} · ${Math.round(ctx.width)}×${Math.round(ctx.height)}px`;
  };
  sync(initialCtx);
  return { update: sync, unmount: () => wrap.remove() };
};
