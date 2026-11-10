/**
 * Framework-agnostic headless layout core of RedDokia (`reddokia/core`).
 * Re-exports pure tree operations, constraint geometry solver, hit-testing, sash resizing, snapshot serialization, and undo/redo history utilities.
 * @ko RedDokia의 프레임워크 독립적인 헤드리스 레이아웃 코어 모듈(`reddokia/core`)입니다. 순수 트리 연산, 제약 기반 지오메트리 솔버, 히트 테스트, 새시 리사이즈, 스냅샷 직렬화 및 실행 취소/다시 실행 히스토리 유틸리티를 내보냅니다.
 *
 * @packageDocumentation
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
