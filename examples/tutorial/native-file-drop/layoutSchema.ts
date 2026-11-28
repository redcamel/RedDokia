import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Workspace for OS local file drops and HTML5 native drag-and-drop (`onExternalNativeDrop`).
 * [KO] OS 로컬 파일 드롭과 HTML5 네이티브 드래그 앤 드롭(`onExternalNativeDrop`)을 시연하는 워크스페이스입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['dropped-file'],
  rightTopEdgeBar: {
    children: ['drop-guide'],
    size: 260,
  },
};
