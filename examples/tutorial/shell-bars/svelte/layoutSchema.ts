import type { RedDokiaLayoutSchema } from 'reddokia';
import StatusBarRight from './StatusBarRight.svelte';
import TopBarRight from './TopBarRight.svelte';

/**
 * [EN] Declarative workbench layout configuring `topBar` (`title`, `logoText`, `renderRight`), `leftTopEdgeBar`, `contents`, and `statusBar` (`renderRight`).
 * [KO] `topBar`(`title`, `logoText`, `renderRight`), `leftTopEdgeBar`, `contents`, `statusBar`(`renderRight`)를 한곳에 선언한 레이아웃 스키마입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  topBar: {
    title: 'RedDokia Studio',
    logoText: 'RD',
    renderRight: TopBarRight,
  },
  leftTopEdgeBar: {
    children: ['workspace'],
    size: 220,
  },
  contents: ['editor'],
  statusBar: {
    renderRight: StatusBarRight,
  },
};
