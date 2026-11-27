var e=`<script lang="ts">\r
  /**\r
   * [EN] Mounts the Async Close Guard (\`onBeforeCloseView\`) workspace with a custom confirmation modal in Svelte 5.\r
   * [KO] Svelte 5 환경에서 커스텀 비동기 확인 모달이 연결된 탭 닫기 보호(\`onBeforeCloseView\`) 워크스페이스를 렌더링합니다.\r
   */\r
  import type { RedDokiaViewSchema } from 'reddokia';\r
  import { RedDokia } from 'reddokia/svelte';\r
  import { layoutSchema } from '../layoutSchema';\r
  import { viewsSchema } from './viewsSchema';\r
\r
  interface PendingCloseRequest {\r
    viewId: string;\r
    title: string;\r
    resolve: (allow: boolean) => void;\r
  }\r
\r
  let pending = $state<PendingCloseRequest | null>(null);\r
\r
  async function handleBeforeClose(\r
    viewId: string,\r
    viewSpec?: RedDokiaViewSchema\r
  ) {\r
    if (!viewSpec?.dirty) return true;\r
    return new Promise<boolean>((resolve) => {\r
      pending = {\r
        viewId,\r
        title: viewSpec.title || viewId,\r
        resolve,\r
      };\r
    });\r
  }\r
\r
  function resolveClose(allow: boolean) {\r
    pending?.resolve(allow);\r
    pending = null;\r
  }\r
<\/script>\r
\r
<div style="width: 100%; height: 100%; position: relative; display: flex">\r
  <RedDokia\r
    views={viewsSchema}\r
    layout={layoutSchema}\r
    onBeforeCloseView={handleBeforeClose}\r
  />\r
\r
  {#if pending}\r
    <div\r
      style="\r
        position: absolute;\r
        inset: 0;\r
        z-index: 999;\r
        background: var(--rd-backdrop-bg, rgba(10, 14, 24, 0.58));\r
        display: flex;\r
        align-items: center;\r
        justify-content: center;\r
      "\r
    >\r
      <div\r
        style="\r
          max-width: 400px;\r
          padding: 20px;\r
          border-radius: 10px;\r
          background: var(--rd-panel-bg);\r
          border: 1px solid var(--rd-border);\r
          color: var(--rd-text-main);\r
          display: flex;\r
          flex-direction: column;\r
          gap: 14px;\r
        "\r
      >\r
        <strong>Unsaved Changes in &ldquo;{pending.title}&rdquo;</strong>\r
        <p style="margin: 0; color: var(--rd-text-muted); font-size: 14px">\r
          This tab has unsaved edits (<code>dirty: true</code>). Discard changes and close?\r
        </p>\r
        <div style="display: flex; justify-content: flex-end; gap: 10px">\r
          <button type="button" onclick={() => resolveClose(false)}>\r
            Cancel (Keep Open)\r
          </button>\r
          <button type="button" onclick={() => resolveClose(true)}>\r
            Discard &amp; Close\r
          </button>\r
        </div>\r
      </div>\r
    </div>\r
  {/if}\r
</div>\r
`;export{e as default};