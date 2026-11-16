import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Persistence & History Studio: combines `storageKey` auto-save, `exportLayoutJson()` / `importLayoutJson()`, and `undoLayout()` / `redoLayout()` (`Alt+Z`).
 * [KO] 자동 저장(`storageKey`), JSON 스냅샷 직렬화(`exportLayoutJson` / `importLayoutJson`), 레이아웃 실행 취소(`Alt+Z` `undoLayout` / `redoLayout`)를 한곳에서 제어합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['persistence-studio'],
    size: 340,
  },
  contents: ['sandbox-a', 'sandbox-b'],
  rightTopEdgeBar: {
    children: ['sandbox-c'],
    size: 240,
  },
};
