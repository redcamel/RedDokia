/**
 * Official Svelte 4 & Svelte 5 Adapter Entrypoint (`reddokia/svelte`).
 * Provides `<RedDokia />` and `use:redDokia` with Zero-Unmount view hosting along with all public types and built-in SVG icon helpers.
 *
 * @ko RedDokia의 Svelte 4/5 공식 어댑터 엔트리(`reddokia/svelte`)입니다. Zero-Unmount 기반 `<RedDokia />` 컴포넌트·`use:redDokia` 액션과 공개 타입, 내장 SVG 아이콘 유틸리티를 내보냅니다.
 *
 * @packageDocumentation
 */

import '../core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';

ensureRedDokiaStyles();

export {
  RedDokia,
  redDokia,
  type RedDokiaSvelteActionReturn,
  type RedDokiaSvelteComponentInstance,
  type RedDokiaSvelteComponent,
} from './RedDokiaSvelte';

export * from '../core/publicApi';
