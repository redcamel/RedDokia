/**
 * Official Vue 3 adapter entrypoint (`reddokia/vue`).
 * Exports `<RedDokia />` with Zero-Unmount `<Teleport>` hosting, Volar `DefineComponent` types, public core types, and built-in SVG icon helpers.
 *
 * @ko RedDokia Vue 3 공식 어댑터 엔트리포인트(`reddokia/vue`)입니다. Zero-Unmount `<Teleport>` 기반 `<RedDokia />` 컴포넌트, Volar `DefineComponent` 타입, 공개 코어 타입 및 내장 SVG 아이콘 유틸리티를 내보냅니다.
 *
 * @packageDocumentation
 */

import '../core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';

ensureRedDokiaStyles();

export {
  RedDokia,
  type RedDokiaVueExpose,
  type RedDokiaVueEmits,
  type RedDokiaVueComponent,
} from './RedDokiaVue';

export * from '../core/publicApi';
