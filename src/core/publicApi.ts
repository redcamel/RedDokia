/**
 * Curated user-facing core API barrel shared across `reddokia`, `reddokia/react`, `reddokia/vue`, and `reddokia/svelte`.
 * Exposes `RedDokiaIcons` and public TypeScript schema/controller/render types without leaking internal style injection helpers, default dictionaries, or low-level solver/hit-test internals.
 *
 * @ko `reddokia`, `reddokia/react`, `reddokia/vue`, `reddokia/svelte` 등 사용자용 엔트리에서 공통으로 재노출하는 핵심 Public API 배럴입니다. 내부 스타일 주입 헬퍼나 저수준 트리/히트테스트 내부 구현을 노출하지 않고 `RedDokiaIcons` 상수 객체와 공개 TypeScript 타입만 깔끔하게 제공합니다.
 *
 * @packageDocumentation
 */

export type {
  RedDokiaDockZone,
  RedDokiaEdgeSlot,
  RedDokiaEmptyBehavior,
  RedDokiaGroupGeometry,
  RedDokiaGroupNode,
  RedDokiaGroupRole,
  RedDokiaLayoutNode,
  RedDokiaLayoutOrientation,
  RedDokiaNodeConstraints,
  RedDokiaRect,
  RedDokiaSashGeometry,
  RedDokiaSolvedGeometry,
  RedDokiaViewGeometry,
  RedDokiaContentsZoneValue,
  RedDokiaController,
  RedDokiaSlotLifecycle,
  RedDokiaEdgeBarSchema,
  RedDokiaEdgeBarZoneValue,
  RedDokiaEmptyContentsRenderProps,
  RedDokiaExternalDragOptions,
  RedDokiaExternalNativeDropEvent,
  RedDokiaFloatingGroup,
  RedDokiaGroupActionsRenderProps,
  RedDokiaGroupActionsSlot,
  RedDokiaGroupSchema,
  RedDokiaIconValue,
  RedDokiaInstance,
  RedDokiaLayoutNodeSchema,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState,
  RedDokiaLocale,
  RedDokiaLocaleStrings,
  RedDokiaOpenViewOptions,
  RedDokiaProps,
  RedDokiaResizeEvent,
  RedDokiaSlotMountHandler,
  RedDokiaSlotRenderProps,
  RedDokiaSplitSchema,
  RedDokiaStatusBarSchema,
  RedDokiaTabContextMenuConfig,
  RedDokiaTabContextMenuItem,
  RedDokiaTabContextMenuItemsResolver,
  RedDokiaTabContextMenuMode,
  RedDokiaTabContextMenuOption,
  RedDokiaTabContextMenuProps,
  RedDokiaTheme,
  RedDokiaThemeId,
  RedDokiaTopBarMenu,
  RedDokiaTopBarMenuItem,
  RedDokiaTopBarSchema,
  RedDokiaViewLifecycle,
  RedDokiaViewMetadataPatch,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
  RedDokiaViewSchema,
  RedDokiaZoneLayoutSchema,
  RedDokiaSplitNode,
} from './types';

export {
  RedDokiaIcons,
  getRedDokiaIconSvg,
  type RedDokiaIconName,
} from './icons/svgRegistry';
