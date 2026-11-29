<!--
  [EN] Displays dropped OS file metadata and renders a live image or text preview when a `File` object is present in `params`.
  [KO] `params.file`로 전달된 실제 OS 로컬 파일의 메타데이터와 이미지·텍스트 미리보기를 표시합니다.
-->
<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia';

const TEXT_EXT_RE = /\.(txt|md|json|ts|tsx|js|jsx|css|html|xml|svg|csv|yml|yaml|log)$/i;

const props = defineProps<RedDokiaViewRenderProps>();
const file = computed(() =>
  props.params?.file instanceof File ? props.params.file : null
);
const imageUrl = ref<string | null>(null);
const textPreview = ref<string | null>(null);

watch(
  file,
  (nextFile, _prev, onCleanup) => {
    imageUrl.value = null;
    textPreview.value = null;
    if (!nextFile) return;

    if (nextFile.type.startsWith('image/')) {
      const url = URL.createObjectURL(nextFile);
      imageUrl.value = url;
      onCleanup(() => URL.revokeObjectURL(url));
      return;
    }

    if (nextFile.type.startsWith('text/') || TEXT_EXT_RE.test(nextFile.name)) {
      let cancelled = false;
      void nextFile
        .slice(0, 8192)
        .text()
        .then((content) => {
          if (!cancelled) {
            textPreview.value =
              nextFile.size > 8192
                ? `${content}\n\n... (truncated at 8 KB)`
                : content;
          }
        });
      onCleanup(() => {
        cancelled = true;
      });
    }
  },
  { immediate: true }
);
</script>

<template>
  <div style="padding: 18px; line-height: 1.65">
    <h3 style="margin: 0 0 8px">{{ viewSchema?.title ?? viewId }}</h3>
    <template v-if="!file">
      <p style="margin: 0 0 10px; opacity: 0.85">
        <code>onExternalNativeDrop</code> intercepts OS file drops and spawns a
        tab from <code>templateId: 'dropped-file'</code> with the dropped
        <code>File</code> passed in <code>params.file</code>.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Try dragging any local image, text, JSON, or Markdown file from Finder /
        Explorer onto any docking zone.
      </p>
    </template>
    <template v-else>
      <p style="margin: 0 0 12px; opacity: 0.85">
        Received via <code>onExternalNativeDrop</code> in
        <code>params.file</code> (<code>{{ params?.mimeType }}</code> ·
        {{ params?.sizeKb }} KB).
      </p>
      <img
        v-if="imageUrl"
        :src="imageUrl"
        :alt="file.name"
        style="
          max-width: 100%;
          max-height: 360px;
          border-radius: 6px;
          border: 1px solid var(--rd-border);
          object-fit: contain;
        "
      />
      <pre
        v-else-if="textPreview !== null"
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
      >{{ textPreview }}</pre>
      <p v-else style="margin: 0; opacity: 0.85">
        Binary file ready ({{ file.size.toLocaleString() }} bytes).
      </p>
      <p style="margin: 10px 0 0; font-size: 14px; opacity: 0.65">
        Try dropping another file onto a split edge or tab bar to open
        additional tabs from <code>templateId: 'dropped-file'</code>.
      </p>
    </template>
  </div>
</template>
