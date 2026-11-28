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

<div style="padding: 20px">
  <h3>{viewSchema?.title ?? viewId}</h3>
  {#if !file}
    <p>
      Drag and drop any local file (image, text, JSON, Markdown, etc.) from your
      OS file explorer onto any docking zone.
    </p>
  {:else}
    <p style="font-size: 13px; opacity: 0.8">
      {params?.mimeType} · {params?.sizeKb} KB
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
          max-height: 360px;
          overflow: auto;
          white-space: pre-wrap;
          word-break: break-word;
        "
      >{textPreview}</pre>
    {:else}
      <p>Binary file ready ({file.size.toLocaleString()} bytes).</p>
    {/if}
  {/if}
</div>
