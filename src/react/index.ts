/**
 * Official React 18 / 19 Adapter Entrypoint (`reddokia/react`).
 * Exports `<RedDokia />` and all public types, themes, and locales.
 *
 * @ko RedDokia의 React 전용 공식 어댑터 엔트리(`reddokia/react`)입니다. `<RedDokia />` 컴포넌트와 공개 타입, 테마, 다국어 사전을 내보냅니다.
 *
 * @packageDocumentation
 */

import '../core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';
import { RedDokia } from './RedDokiaReact';

ensureRedDokiaStyles();

export { RedDokia };
export * from '../core/publicApi';
