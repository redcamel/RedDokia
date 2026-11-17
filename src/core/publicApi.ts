/**
 * Curated user-facing core API barrel shared across `reddokia`, `reddokia/react`, `reddokia/vue`, and `reddokia/svelte`.
 * Exposes `RedDokiaIcons` and public TypeScript schema/controller/render types without leaking internal style injection helpers, default dictionaries, or low-level solver/hit-test internals.
 *
 * @ko `reddokia`, `reddokia/react`, `reddokia/vue`, `reddokia/svelte` 등 사용자용 엔트리에서 공통으로 재노출하는 핵심 Public API 배럴입니다. 내부 스타일 주입 헬퍼나 저수준 트리/히트테스트 내부 구현을 노출하지 않고 `RedDokiaIcons` 상수 객체와 공개 TypeScript 타입만 깔끔하게 제공합니다.
 *
 * @packageDocumentation
 */

export type {
  DockZone,
  EdgeSlot,
  GroupNode,
  GroupRole,
  LayoutNode,
  LayoutOrientation,
  NodeConstraints,
  Rect,
  RedDokiaCommandItem,
  RedDokiaContentsZoneValue,
  RedDokiaController,
  RedDokiaDefaultSlot,
  RedDokiaDomSlotLifecycle,
  RedDokiaEdgeBarSchema,
  RedDokiaEdgeBarZoneValue,
  RedDokiaEmptyContentsMountHandler,
  RedDokiaEmptyContentsRenderProps,
  RedDokiaFloatingGroup,
  RedDokiaGroupHeaderActionsMountHandler,
  RedDokiaGroupHeaderRenderProps,
  RedDokiaGroupSchema,
  RedDokiaIconValue,
  RedDokiaInstance,
  RedDokiaLayoutNodeSchema,
  RedDokiaLayoutPreset,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState,
  RedDokiaLocale,
  RedDokiaLocaleStrings,
  RedDokiaOpenViewOptions,
  RedDokiaOptions,
  RedDokiaProps,
  RedDokiaResizeEvent,
  RedDokiaSlotRenderProps,
  RedDokiaSplitSchema,
  RedDokiaStatusBarRightMountHandler,
  RedDokiaStatusBarSchema,
  RedDokiaTabContextMenuItem,
  RedDokiaTabContextMenuProps,
  RedDokiaTabMountHandler,
  RedDokiaTabRenderProps,
  RedDokiaTheme,
  RedDokiaTopBarRightMountHandler,
  RedDokiaTopBarSchema,
  RedDokiaViewLifecycle,
  RedDokiaViewMetadataPatch,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
  RedDokiaViewSchema,
  RedDokiaZoneLayoutShorthand,
  ResponsiveCollapsePolicy,
  SplitNode,
} from './types';

export {
  RedDokiaIcons,
  createSvgIconElement,
  getRedDokiaIconSvg,
  type RedDokiaIconName,
} from './icons/svgRegistry';
