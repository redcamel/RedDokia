/**
 * Official Vue 3 Adapter Entrypoint (`reddokia/vue`).
 * Provides `<RedDokia />` with Zero-Unmount `<Teleport>` view hosting.
 *
 * @packageDocumentation
 */

import '../core/styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';

ensureRedDokiaStyles();

export {
  RedDokia,
  type RedDokiaVueExpose,
  type RedDokiaVueComponent,
} from './RedDokiaVue';

export * from '../core/publicApi';
