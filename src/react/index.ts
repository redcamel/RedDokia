/**
 * Official React 18 / 19 Adapter Entrypoint (`reddokia/react`).
 * Exports `<RedDokia />`, `<RedDokiaGrid />`, `<RedDokiaWorkbench />`, `<ViewIcon />`, and all universal core types and utilities.
 *
 * @ko RedDokia의 React 전용 공식 어댑터 엔트리(`reddokia/react`)입니다. `<RedDokia />`, `<RedDokiaGrid />`, `<RedDokiaWorkbench />`, `<ViewIcon />` 컴포넌트와 코어 타입/유틸리티를 내보냅니다.
 *
 * @packageDocumentation
 */

import '../core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';
import { RedDokia } from './components/RedDokia';

ensureRedDokiaStyles();

export { ViewIcon, type ViewIconProps } from './components/ViewIcon';
export { RedDokia };
export const RedDokiaWorkbench = RedDokia;
export {
  RedDokiaGrid,
  type RedDokiaGridProps,
} from './components/RedDokiaGrid';
export * from '../core';
