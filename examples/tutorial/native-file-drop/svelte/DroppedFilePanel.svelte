<!--
  [EN] Displays dropped OS file metadata and renders a live image or text preview when a `File` object is present in `params`.
  [KO] `params.file`로 전달된 실제 OS 로컬 파일의 메타데이터와 이미지·텍스트 미리보기를 표시합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  const TEXT_EXT_RE = /\.(txt|md|json|ts|tsx|js|jsx|css|html|xml|svg|csv|yml|yaml|log)$/i;

  let { viewId, viewSchema, params }: RedDokiaViewRenderProps = $props();
  let file = $derived(params?.file instanceof File ? params.file : null);
  let imageUrl = $state<string | null>(null);
  let textPreview = $state<string | null>(null);

  $effect(() => {
    imageUrl = null;
    textPreview = null;
    const currentFile = file;
    if (!currentFile) return;

    if (currentFile.type.startsWith('image/')) {
      const url = URL.createObjectURL(currentFile);
      imageUrl = url;
      return () => URL.revokeObjectURL(url);
    }

    if (
      currentFile.type.startsWith('text/') ||
      TEXT_EXT_RE.test(currentFile.name)
    ) {
      let cancelled = false;
      void currentFile
        .slice(0, 8192)
        .text()
        .then((content) => {
          if (!cancelled) {
            textPreview =
              currentFile.size > 8192
                ? `${content}\n\n... (truncated at 8 KB)`
                : content;
          }
        });
      return () => {
        cancelled = true;
      };
    }
  });
</script>

<div style="padding: 18px; line-height: 1.65">
  <h3 style="margin: 0 0 8px">{viewSchema?.title ?? viewId}</h3>
  {#if !file}
    <p style="margin: 0 0 10px; opacity: 0.85">
      <code>onExternalNativeDrop</code> intercepts OS file drops and spawns a
      tab from <code>templateId: 'dropped-file'</code> with the dropped
      <code>File</code> passed in <code>params.file</code>.
    </p>
    <p style="margin: 0; font-size: 14px; opacity: 0.65">
      Try dragging any local image, text, JSON, or Markdown file from Finder /
      Explorer onto any docking zone.
    </p>
  {:else}
    <p style="margin: 0 0 12px; opacity: 0.85">
      Received via <code>onExternalNativeDrop</code> in
      <code>params.file</code> (<code>{params?.mimeType}</code> ·
      {params?.sizeKb} KB).
    </p>
    {#if imageUrl}
      <img
        src={imageUrl}
        alt={file.name}
        style="
          max-width: 100%;
          max-height: 360px;
          border-radius: 6px;
          border: 1px solid var(--rd-border);
          object-fit: contain;
        "
      />
    {:else if textPreview !== null}
      <pre
        style="
          margin: 0;
          padding: 10px 12px;
          border-radius: 6px;
          border: 1px solid var(--rd-border);
          background: var(--rd-group-header-bg);
          color: var(--rd-text-main);
          max-height: 360px;
          overflow: auto;
          white-space: pre-wrap;
          word-break: break-word;
          font-size: 13px;
          line-height: 1.5;
        "
      >{textPreview}</pre>
    {:else}
      <p style="margin: 0; opacity: 0.85">
        Binary file ready ({file.size.toLocaleString()} bytes).
      </p>
    {/if}
    <p style="margin: 10px 0 0; font-size: 14px; opacity: 0.65">
      Try dropping another file onto a split edge or tab bar to open additional
      tabs from <code>templateId: 'dropped-file'</code>.
    </p>
  {/if}
</div>
