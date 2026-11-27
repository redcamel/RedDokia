var e=`import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;
let nextWidgetIndex = 2;

/**
 * [EN] Wires external palette pointer drags (\`startExternalDrag\`) and HTML5 / OS native file drops (\`onExternalNativeDrop\`) in Vanilla JS.
 * [KO] Vanilla JS에서 외부 팔레트 포인터 드래그(\`startExternalDrag\`)와 HTML5 / OS 로컬 파일 드롭(\`onExternalNativeDrop\`)을 연결합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  onExternalNativeDrop({ files, dataTransfer }) {
    const widgetIndex = nextWidgetIndex++;
    if (files.length > 0) {
      return files.map((file, fileIdx) => ({
        viewId: \`native-file-\${widgetIndex}-\${fileIdx}\`,
        templateId: 'dropped-widget',
        title: file.name,
        params: {
          source: 'OS File Drop',
          kind: file.type || 'application/octet-stream',
          label: file.name,
          sizeKb: Math.max(1, Math.round(file.size / 1024)),
        },
      }));
    }
    const label =
      dataTransfer?.getData('text/plain') || \`NativeAsset_\${widgetIndex}\`;
    return {
      viewId: \`native-asset-\${widgetIndex}\`,
      templateId: 'dropped-widget',
      title: \`\${label} #\${widgetIndex}\`,
      params: {
        source: 'HTML5 Drag & Drop',
        kind: 'Asset',
        label,
      },
    };
  },
});

// Example external palette drag binding:
// chartChip.addEventListener('pointerdown', (e) => {
//   const widgetIndex = nextWidgetIndex++;
//   dock.startExternalDrag(e, {
//     viewId: \`widget-drag-\${widgetIndex}\`,
//     templateId: 'dropped-widget',
//     title: \`Dragged Widget #\${widgetIndex}\`,
//     params: { source: 'startExternalDrag', kind: 'Chart', label: \`AnalyticsChart_\${widgetIndex}\` },
//   });
// });
`;export{e as default};