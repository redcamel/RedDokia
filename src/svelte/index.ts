/**
 * Official Svelte 4 & Svelte 5 Adapter Entrypoint (`reddokia/svelte`).
 * Provides `<RedDokia />`, `<RedDokiaGrid />`, `<RedDokiaWorkbench />`, `use:redDokia`, `use:redDokiaGrid`, and `createRedDokiaSvelte` with Zero-Unmount view hosting.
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
  redDokia,
  redDokiaGrid,
  createRedDokiaSvelte,
  type RedDokiaSvelteProps,
  type RedDokiaSvelteActionReturn,
  type RedDokiaSvelteComponentInstance,
  type RedDokiaSvelteComponent,
} from './RedDokiaSvelte';

export * from '../core/publicApi';
