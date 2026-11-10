/**
 * Official Vue 3 Adapter Entrypoint (`reddokia/vue`).
 * Provides `<RedDokia />`, `<RedDokiaGrid />`, and `createRedDokiaVue` with Zero-Unmount `<Teleport>` view hosting.
 *
 * @packageDocumentation
 */

import '../core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';

ensureRedDokiaStyles();

export {
  RedDokia,
  RedDokiaGrid,
  RedDokiaWorkbench,
  createRedDokiaVue,
  normalizeVueViews,
  isVueComponentDefinition,
  type RedDokiaVueProps,
  type RedDokiaVueExpose,
  type RedDokiaVueComponent,
} from './RedDokiaVue';

export * from '../core';
