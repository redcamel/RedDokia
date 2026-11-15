/**
 * Official Svelte 4 & Svelte 5 Adapter Entrypoint (`reddokia/svelte`).
 * Provides `<RedDokia />` and `use:redDokia` with Zero-Unmount view hosting.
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
