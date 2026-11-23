import { RedDokia, RedDokiaIcons } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  storageKey: 'reddokia-studio-demo-v1',
  renderGroupActions: (slotEl, { groupId, controller }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rd-group-action-btn';
    btn.textContent = '+';
    btn.title = 'New Tab';
    btn.addEventListener('click', () => {
      const id = `note-${Date.now() % 10000}`;
      controller.openView(id, {
        templateId: 'editor-app',
        targetGroupId: groupId,
        title: `${id}.ts`,
        params: { filename: `${id}.ts`, code: '// Quick note\n' },
      });
    });
    slotEl.appendChild(btn);
    return () => btn.remove();
  },
  getTabContextMenuItems: ({ viewId, viewSpec, controller }) => [
    {
      id: 'duplicate-tab',
      label: 'Duplicate Tab',
      icon: RedDokiaIcons.Layers,
      dividerBefore: true,
      action: () => {
        const copyId = `${viewId}-copy-${Date.now() % 1000}`;
        controller.openView(copyId, {
          templateId: 'editor-app',
          title: `${viewSpec?.title || viewId} (Copy)`,
          params: viewSpec?.params,
        });
      },
    },
  ],
  onBeforeCloseView: (_viewId, spec) => {
    if (!spec?.dirty) return true;
    return window.confirm(`Discard unsaved changes in "${spec.title}"?`);
  },
  onExternalNativeDrop: ({ files, dataTransfer }) => {
    const n = Date.now() % 10000;
    if (files.length > 0) {
      return files.map((file, idx) => ({
        viewId: `drop-file-${n}-${idx}`,
        templateId: 'editor-app',
        title: file.name,
        params: { filename: file.name, code: `// Dropped OS file: ${file.name}\n` },
      }));
    }
    const text = dataTransfer?.getData('text/plain') || `Asset_${n}.txt`;
    return {
      viewId: `drop-asset-${n}`,
      templateId: 'editor-app',
      title: text,
      params: { filename: text, code: `// Dropped payload: ${text}\n` },
    };
  },
});
