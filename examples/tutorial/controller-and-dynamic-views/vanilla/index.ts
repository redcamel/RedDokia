import { RedDokia } from 'reddokia';
import { focusLayoutSchema, layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

let nativeSeq = 2;

/**
 * [KO] 반환된 `dock` 인스턴스에서 분할, Zen 최대화, 레이아웃 전환(`setLayout`), 동적 파라미터 탭 생성(`openView`), 외부 네이티브 파일 드롭(`onExternalNativeDrop`)을 직접 처리합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  onExternalNativeDrop({ files, dataTransfer }) {
    const n = nativeSeq++;
    if (files.length > 0) {
      return files.map((file, idx) => ({
        viewId: `native-file-${n}-${idx}`,
        templateId: 'entity-template',
        title: file.name,
        params: { entityName: file.name, hp: Math.max(1, Math.round(file.size / 1024)) },
      }));
    }
    const label = dataTransfer?.getData('text/plain') || `NativeAsset_${n}`;
    return {
      viewId: `native-asset-${n}`,
      templateId: 'entity-template',
      title: `${label} #${n}`,
      params: { entityName: label, hp: 500 },
    };
  },
});

export const applyFocusLayout = () => dock.setLayout(focusLayoutSchema);

// Example external controller calls:
// dock.splitGroup(undefined, 'horizontal');
// dock.toggleSidePanel('left');
// dock.toggleMaximizeGroup('contents');
// applyFocusLayout();
// dock.openView('entity-dragon', { templateId: 'entity-template', params: { entityName: 'DragonBoss', hp: 950 } });
// paletteChip.addEventListener('pointerdown', (e) => dock.startExternalDrag(e, { viewId: 'entity-drag-1', templateId: 'entity-template', title: 'Dragged Widget' }));
