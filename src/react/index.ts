/**
 * Official React 18 / 19 Adapter Entrypoint (`reddokia/react`).
 * Exports `<RedDokia />` with Zero-Unmount `createPortal` hosting along with all public types and built-in SVG icon helpers.
 *
 * @ko RedDokia의 React 18/19 공식 어댑터 엔트리(`reddokia/react`)입니다. Zero-Unmount `createPortal` 기반 `<RedDokia />` 컴포넌트와 공개 타입, 내장 SVG 아이콘 유틸리티를 내보냅니다.
 *
 * @packageDocumentation
 */

import '../core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';
import { RedDokia } from './RedDokiaReact';

ensureRedDokiaStyles();

export { RedDokia };
export * from '../core/publicApi';
