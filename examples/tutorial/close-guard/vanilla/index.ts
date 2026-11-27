import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the workspace and custom confirmation modal
// [KO] 워크스페이스와 커스텀 확인 모달을 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;
container.style.position = 'relative';

/**
 * [EN] Mounts the Async Close Guard (`onBeforeCloseView`) workspace directly into `container`.
 * [KO] 비동기 탭 닫기 보호(`onBeforeCloseView`) 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  // [EN] Intercept tab closure with an async Promise<boolean> confirmation modal
  // [KO] 탭이 닫히기 직전 비동기 Promise<boolean> 모달을 띄워 닫기 여부를 결정
  // [EN] Return `false` (or `Promise<false>`) to cancel closing a dirty tab
  // [KO] `false`(또는 `Promise<false>`)를 반환하면 미저장 탭 닫기를 취소합니다
  onBeforeCloseView: async (viewId, viewSchema) => {
    if (!viewSchema?.dirty) return true;
    return new Promise<boolean>((resolve) => {
      const modal = document.createElement('div');
      modal.style.cssText =
        'position:absolute;inset:0;z-index:999;background:var(--rd-backdrop-bg,rgba(10,14,24,0.58));display:flex;align-items:center;justify-content:center;';
      modal.innerHTML = `
        <div style="max-width:400px;padding:20px;border-radius:10px;background:var(--rd-panel-bg);border:1px solid var(--rd-border);color:var(--rd-text-main);display:flex;flex-direction:column;gap:14px;">
          <strong>Unsaved Changes in "${viewSchema.title || viewId}"</strong>
          <p style="margin:0;color:var(--rd-text-muted);font-size:14px;">This tab has unsaved edits (<code>dirty: true</code>). Discard changes and close?</p>
          <div style="display:flex;justify-content:flex-end;gap:10px;">
            <button type="button" data-cancel>Cancel (Keep Open)</button>
            <button type="button" data-confirm>Discard &amp; Close</button>
          </div>
        </div>
      `;
      modal.querySelector('[data-cancel]')!.addEventListener('click', () => {
        modal.remove();
        resolve(false);
      });
      modal.querySelector('[data-confirm]')!.addEventListener('click', () => {
        modal.remove();
        resolve(true);
      });
      container.appendChild(modal);
    });
  },
});
