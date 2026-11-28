/**
 * Official Svelte 5 adapter entrypoint (`reddokia/svelte`).
 * Exports `<RedDokia />` and `use:redDokia` with native `mount`/`unmount`/`onDestroy` and `SvelteMap` reactive props, public types, and built-in SVG icon helpers.
 *
 * @ko RedDokia Svelte 5 공식 어댑터 엔트리포인트(`reddokia/svelte`)입니다. 네이티브 `mount`/`unmount`/`onDestroy` 및 `SvelteMap` 반응형 props 기반 `<RedDokia />` 컴포넌트·`use:redDokia` 액션, 공개 타입 및 내장 SVG 아이콘 유틸리티를 내보냅니다.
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
