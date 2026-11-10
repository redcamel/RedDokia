/**
 * React adapter entry point for RedDokia (`src/react`).
 * Exports `<RedDokia />`, `<RedDokiaGrid />`, and `<ViewIcon />`.
 * @ko RedDokia의 React 전용 컴포넌트 계층(`src/react`) 엔트리입니다. `<RedDokia />`, `<RedDokiaGrid />`, `<ViewIcon />` 컴포넌트를 내보냅니다.
 *
 * @packageDocumentation
 */

export { ViewIcon, type ViewIconProps } from './components/ViewIcon';
export { RedDokia } from './components/RedDokia';
export {
  RedDokiaGrid,
  type RedDokiaGridProps,
} from './components/RedDokiaGrid';
