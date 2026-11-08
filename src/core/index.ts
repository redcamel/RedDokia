/**
 * RedDokia Headless Core Engine (Framework-Agnostic Zero-Allocation Core)
 *
 * Pure TypeScript layout geometry solver, tree mutations, sash resize math,
 * 5-Zone + Edge + Tab-Slot hit-tester, snapshot serializer/reconciler,
 * responsive collapse evaluator, and tab scroll ergonomics.
 * Can be used directly with Vanilla JS, Vue, Svelte, Solid, or custom WebGL/WebGPU shells.
 */
export * from '../types';
export * from './treeOps';
export * from './snapshotSerializer';
export * from './geometrySolver';
export * from './hitTester';
export * from './sashResizeController';
export * from './layoutHistory';
export * from './responsiveCollapse';
export * from './tabScrollErgonomics';
