import { createRedDokia, type RedDokiaInstance } from 'reddokia';
import { step25LayoutSchema } from '../../layoutSchema';
import { step25ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the simulator bar and workspace
// [KO] 시뮬레이터 바와 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;
container.innerHTML = `
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column;">
    <div style="min-height: 40px; padding: 6px 14px; display: flex; align-items: center; gap: 10px; border-bottom: 1px solid var(--rd-border); font-family: var(--rd-font-mono); font-size: 13px;">
      <strong>storageVersion:</strong>
      <button type="button" data-ver="v1">v1</button>
      <button type="button" data-ver="v2">v2 (Invalidate Cache)</button>
      <button type="button" data-remount>Remount (#1)</button>
    </div>
    <div id="dock-stage" style="flex: 1; min-height: 0;"></div>
  </div>
`;

const stageEl = container.querySelector<HTMLElement>('#dock-stage')!;
const remountBtn = container.querySelector<HTMLButtonElement>('[data-remount]')!;
let schemaVer: 'v1' | 'v2' = 'v1';
let mountSeq = 1;
let currentInstance: RedDokiaInstance | null = null;

function mountWorkspace() {
  currentInstance?.destroy();
  stageEl.innerHTML = '';
  currentInstance = createRedDokia(stageEl, {
    views: step25ViewsSchema,
    defaultLayout: step25LayoutSchema,
    storageKey: 'reddokia-tutorial-step25',
    storageVersion: schemaVer,
    showTopBar: false,
    showStatusBar: false,
    showEdgeBars: false,
  });
}

container.querySelectorAll<HTMLButtonElement>('[data-ver]').forEach((btn) => {
  btn.addEventListener('click', () => {
    schemaVer = btn.dataset.ver as 'v1' | 'v2';
    mountWorkspace();
  });
});

remountBtn.addEventListener('click', () => {
  mountSeq += 1;
  remountBtn.textContent = `Remount (#${mountSeq})`;
  mountWorkspace();
});

mountWorkspace();
export { currentInstance as instance };
