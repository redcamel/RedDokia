/**
 * Official React 18 / 19 Adapter Entrypoint (`reddokia/react`).
 * Exports `<RedDokia />`, `<RedDokiaGrid />`, `<RedDokiaWorkbench />`, `<ViewIcon />`, and all public types, themes, and locales.
 *
 * @ko RedDokia의 React 전용 공식 어댑터 엔트리(`reddokia/react`)입니다. `<RedDokia />`, `<RedDokiaGrid />`, `<RedDokiaWorkbench />`, `<ViewIcon />` 컴포넌트와 공개 타입, 테마, 다국어 사전을 내보냅니다.
 *
 * @packageDocumentation
 */

import '../core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';
import { RedDokia } from './RedDokia';

ensureRedDokiaStyles();

export { ViewIcon, type ViewIconProps } from './ViewIcon';
export { RedDokia };
export const RedDokiaWorkbench = RedDokia;
export {
  RedDokiaGrid,
  type RedDokiaGridProps,
} from './RedDokiaGrid';
export * from '../core/publicApi';
