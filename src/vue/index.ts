/**
 * Official Vue 3 Adapter Entrypoint (`reddokia/vue`).
 * Provides `<RedDokia />` with Zero-Unmount `<Teleport>` view hosting along with all public types and built-in SVG icon helpers.
 *
 * @ko RedDokia의 Vue 3 공식 어댑터 엔트리(`reddokia/vue`)입니다. Zero-Unmount `<Teleport>` 기반 `<RedDokia />` 컴포넌트와 공개 타입, 내장 SVG 아이콘 유틸리티를 내보냅니다.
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
