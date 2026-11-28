<script lang="ts">
  /**
   * [EN] Opens real OS local files dropped onto any docking zone via `onExternalNativeDrop` in Svelte 5.
   * [KO] Svelte 5에서 OS 탐색기에서 끌어다 놓은 실제 로컬 파일을 `onExternalNativeDrop`으로 새 탭에 엽니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';

  let nextFileIndex = $state(1);
</script>

<div style="width: 100%; height: 100%">
  <RedDokia
    views={viewsSchema}
    layout={layoutSchema}
    onExternalNativeDrop={({ files }) => {
      // [EN] Convert dropped OS files into docked tabs carrying the `File` object in `params`
      // [KO] 드롭된 OS 로컬 파일 목록을 `File` 객체가 담긴 새 탭 스펙 배열로 변환합니다.
      if (files.length === 0) return;
      const batchIndex = nextFileIndex;
      nextFileIndex = batchIndex + 1;
      return files.map((file, idx) => ({
        viewId: `os-file-${batchIndex}-${idx}`,
        templateId: 'dropped-file',
        title: file.name,
        params: {
          file,
          fileName: file.name,
          mimeType: file.type || 'application/octet-stream',
          sizeKb: Math.max(1, Math.round(file.size / 1024)),
        },
      }));
    }}
  />
</div>
