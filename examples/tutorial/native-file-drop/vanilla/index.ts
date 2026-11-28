import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;
container.style.cssText = 'width:100%;height:100%;display:flex;flex-direction:column;';

// [EN] Build an external HTML5 draggable file chip bar above the RedDokia workspace.
// [KO] RedDokia 워크스페이스 상단에 HTML5 드래그 파일 칩 바를 구성합니다.
const toolbar = document.createElement('header');
toolbar.style.cssText =
  'display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:6px 10px;border-bottom:1px solid var(--rd-border);background:var(--rd-group-header-bg);';

const dockHost = document.createElement('div');
dockHost.style.cssText = 'flex:1;min-height:0;';
container.append(toolbar, dockHost);

let nextFileIndex = 2;

/**
 * [EN] Wires OS local file drops and HTML5 native drags (`onExternalNativeDrop`) in Vanilla TS.
 * [KO] Vanilla TS에서 OS 로컬 파일 드롭과 HTML5 네이티브 드래그(`onExternalNativeDrop`)를 연결합니다.
 */
export const dock = new RedDokia(dockHost, {
  views: viewsSchema,
  layout: layoutSchema,
  // [EN] Convert dropped OS files or HTML5 `dataTransfer` payloads into docked tabs
  // [KO] 드롭된 OS 파일 또는 HTML5 `dataTransfer` 페이로드를 새 탭 스펙으로 변환
  onExternalNativeDrop({ files, dataTransfer }) {
    const fileIndex = nextFileIndex++;
    if (files.length > 0) {
      return files.map((file, idx) => ({
        viewId: `native-file-${fileIndex}-${idx}`,
        templateId: 'dropped-file',
        title: file.name,
        params: {
          source: 'OS File Drop',
          mimeType: file.type || 'application/octet-stream',
          fileName: file.name,
          sizeKb: Math.max(1, Math.round(file.size / 1024)),
        },
      }));
    }
    const fileName =
      dataTransfer?.getData('text/plain') || `NativeAsset_${fileIndex}`;
    return {
      viewId: `native-asset-${fileIndex}`,
      templateId: 'dropped-file',
      title: `${fileName} #${fileIndex}`,
      params: {
        source: 'HTML5 Drag & Drop',
        mimeType: 'model/gltf-binary',
        fileName,
      },
    };
  },
});

// [EN] Native HTML5 draggable chip that triggers `onExternalNativeDrop` on drop.
// [KO] 드롭 시 `onExternalNativeDrop`을 트리거하는 네이티브 HTML5 드래그 칩입니다.
const nativeChip = document.createElement('div');
nativeChip.draggable = true;
nativeChip.textContent = '📄 Asset_Scene.glb (HTML5 Drag)';
nativeChip.style.cssText =
  'cursor:grab;padding:4px 10px;border-radius:6px;border:1px dashed var(--rd-accent);font-size:14px;user-select:none;';
nativeChip.addEventListener('dragstart', (e) => {
  e.dataTransfer?.setData('text/plain', 'Asset_Scene.glb');
});

const hint = document.createElement('span');
hint.textContent = 'or drop any local file from your OS explorer';
hint.style.cssText = 'font-size:13px;opacity:0.78;';

toolbar.append(nativeChip, hint);
