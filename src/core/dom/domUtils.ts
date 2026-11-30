import {
  createSvgIconElement,
  isImageUrlIconString,
  isValidViewIconValue,
} from '../icons/svgRegistry';
import type {
  RedDokiaLocaleStrings,
  RedDokiaSlotLifecycle,
  RedDokiaTheme,
} from '../types';

/**
 * Optional adapter callback allowing host frameworks (e.g. React) to render custom framework icon nodes into a DOM slot.
 *
 * @ko 호스트 프레임워크(예: React)가 커스텀 아이콘 컴포넌트나 JSX 노드를 DOM 슬롯 내부에 포털 렌더링할 수 있도록 연결하는 브릿지 콜백 타입입니다.
 */
export type CustomIconBridge = (
  hostEl: HTMLElement,
  iconValue: unknown,
  className: string
) => (() => void) | void;

/**
 * Moves a persistent DOM element (`nodeToMove`) into `targetParent` without resetting `<iframe>`, focus, or animation state when supported by the browser (`Element.prototype.moveBefore`).
 * @ko 브라우저가 `Element.prototype.moveBefore`를 지원할 경우 `<iframe>`, 포커스, 애니메이션 상태를 잃지 않고 영구 DOM 노드를 대상 부모로 이동하며, 미지원 환경이나 교차 문서(Pop-out) 이동 시 `appendChild`로 안전하게 폴백합니다.
 *
 * @param targetParent - Destination parent element
 * @ko @param targetParent - 이동할 대상 부모 엘리먼트
 * @param nodeToMove - Persistent element to reparent
 * @ko @param nodeToMove - 부모를 옮길 영구 DOM 엘리먼트
 */
export function safeMoveElement(
  targetParent: HTMLElement,
  nodeToMove: HTMLElement
): void {
  if (nodeToMove.parentElement === targetParent) return;
  const parentWithMove = targetParent as HTMLElement & {
    moveBefore?: (node: Node, child: Node | null) => void;
  };
  if (
    typeof parentWithMove.moveBefore === 'function' &&
    targetParent.ownerDocument === nodeToMove.ownerDocument &&
    nodeToMove.isConnected
  ) {
    try {
      parentWithMove.moveBefore(nodeToMove, null);
      return;
    } catch {
      // Fall back to appendChild when moveBefore rejects cross-document or detached moves
    }
  }
  targetParent.appendChild(nodeToMove);
}

/**
 * Scrolls a newly selected tab button into view within its horizontal tab strip without scrolling the outer page.
 * @ko 선택된 활성 탭을 외부 페이지 스크롤 점프 없이 탭 스트립 컨테이너 내부에서만 보이도록 스크롤합니다.
 *
 * @param tabEl - Active tab button element
 * @ko @param tabEl - 활성 탭 버튼 엘리먼트
 */
export function scrollActiveTabIntoView(tabEl: HTMLElement | null): void {
  if (!tabEl || typeof tabEl.scrollIntoView !== 'function') return;
  try {
    tabEl.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      container: 'nearest',
    } as ScrollIntoViewOptions);
  } catch {
    // Older browsers and test harnesses may reject ScrollIntoViewOptions
  }
}

/**
 * Renders a built-in SVG icon, DOM node, or framework-bridged custom icon inside `container`.
 * @ko 내장 SVG 아이콘 이름, DOM 노드, 또는 프레임워크 커스텀 아이콘 브릿지를 통해 `container` 내부에 아이콘을 마운트합니다.
 *
 * @returns Optional cleanup function if a custom framework icon portal was mounted
 * @ko @returns 프레임워크 커스텀 아이콘 포털이 마운트된 경우 정리(cleanup) 함수
 */
export function renderIconIntoDom(
  container: HTMLElement,
  iconValue: unknown,
  className = 'rd-view-svg-icon',
  customIconBridge?: CustomIconBridge,
  doc?: Document
): (() => void) | undefined {
  if (!isValidViewIconValue(iconValue)) return undefined;

  if (typeof iconValue === 'string') {
    const svg = createSvgIconElement(iconValue, className, doc);
    if (svg) {
      container.appendChild(svg);
    }
    return undefined;
  }

  if (typeof Node !== 'undefined' && iconValue instanceof Node) {
    const clone = iconValue.cloneNode(true) as HTMLElement;
    container.appendChild(clone);
    return undefined;
  }

  if (customIconBridge) {
    const slot = (doc ?? document).createElement('span');
    slot.className = 'rd-custom-icon-slot';
    slot.style.display = 'inline-flex';
    slot.style.alignItems = 'center';
    container.appendChild(slot);
    const cleanup = customIconBridge(slot, iconValue, className);
    return typeof cleanup === 'function' ? cleanup : undefined;
  }

  return undefined;
}

/**
 * Creates a standardized icon action button for group headers.
 *
 * @ko 그룹 헤더 우측에 배치되는 표준 아이콘 액션 버튼을 생성합니다.
 */
export function createGroupActionButton(
  iconName: string,
  title: string,
  onClick: () => void,
  extraClass = ''
): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = extraClass
    ? `rd-group-action-btn ${extraClass}`
    : 'rd-group-action-btn';
  btn.title = title;
  const svg = createSvgIconElement(iconName, 'rd-group-action-svg');
  if (svg) btn.appendChild(svg);
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    onClick();
  });
  return btn;
}

/**
 * Applies theme CSS custom properties and optional inline style overrides to a workbench or pop-out root element.
 *
 * @ko 워크벤치 또는 팝아웃 루트 요소에 테마 CSS 변수와 선택적 인라인 스타일 오버라이드를 적용합니다.
 */
export function applyThemeCssVars(
  rootEl: HTMLElement,
  theme: RedDokiaTheme,
  inlineStyle?: Partial<CSSStyleDeclaration> | Record<string, unknown>
): void {
  const {
    id,
    base,
    shellBg,
    topBarBg,
    edgeBarBg,
    groupHeaderBg,
    contentsBg,
    panelBg,
    border,
    accent,
    accentSecondary,
    textMain,
    textMuted,
    tabActiveBg,
    islandRadius,
    fontSans,
    fontMono,
    warning,
    danger,
  } = theme;
  rootEl.setAttribute('data-reddokia-theme', id);
  rootEl.setAttribute(
    'data-reddokia-base-theme',
    base ?? (id === 'light' ? 'light' : 'dark')
  );

  const setOrRemove = (prop: string, val?: string) => {
    if (val) {
      rootEl.style.setProperty(prop, val);
    } else {
      rootEl.style.removeProperty(prop);
    }
  };

  setOrRemove('--rd-shell-bg', shellBg);
  setOrRemove('--rd-topbar-bg', topBarBg);
  setOrRemove('--rd-edgebar-bg', edgeBarBg);
  setOrRemove('--rd-group-header-bg', groupHeaderBg);
  setOrRemove('--rd-contents-bg', contentsBg);
  setOrRemove('--rd-panel-bg', panelBg);
  setOrRemove('--rd-border', border);
  setOrRemove('--rd-accent', accent);
  setOrRemove('--rd-accent-secondary', accentSecondary);
  setOrRemove('--rd-text-main', textMain);
  setOrRemove('--rd-text-muted', textMuted);
  setOrRemove('--rd-tab-active-bg', tabActiveBg);
  setOrRemove('--rd-island-radius', islandRadius);
  setOrRemove('--rd-font-sans', fontSans);
  setOrRemove('--rd-font-mono', fontMono);
  setOrRemove('--rd-warning', warning);
  setOrRemove('--rd-danger', danger);

  if (inlineStyle) {
    for (const [k, v] of Object.entries(inlineStyle)) {
      if (v === undefined || v === null) continue;
      if (k.startsWith('--')) {
        rootEl.style.setProperty(k, String(v));
      } else {
        (rootEl.style as unknown as Record<string, string>)[k] = String(v);
      }
    }
  }
}

/**
 * Invokes a standard DOM slot callback `(container, domArg) => cleanup | lifecycle | Node | string` into `container`.
 *
 * @ko 표준 DOM 슬롯 콜백(`(container, domArg) => cleanup | lifecycle | Node | string`)을 대상 `container`에 실행합니다.
 */
function invokeDomSlotHandler<TDomArg>(
  fn: ((...args: any[]) => any) | undefined,
  container: HTMLElement,
  domArg: TDomArg
): void | (() => void) | RedDokiaSlotLifecycle<TDomArg> {
  if (typeof fn !== 'function') return undefined;

  const res = fn(container, domArg);
  if (typeof Node !== 'undefined' && res instanceof Node && res !== container) {
    container.appendChild(res);
    return undefined;
  }
  if (typeof res === 'string') {
    container.innerHTML = res;
    return undefined;
  }
  return res;
}

/**
 * Adapter callback used by framework wrappers to mount a dynamic component into a DOM slot container.
 *
 * @ko 프레임워크 래퍼가 동적 컴포넌트를 DOM 슬롯 컨테이너에 마운트할 때 사용하는 어댑터 콜백 타입입니다.
 */
export type DynamicComponentMounter = (
  comp: unknown,
  container: HTMLElement,
  initialProps: any
) => any;

/**
 * Shared lifecycle controller for mounting, updating, and tearing down custom DOM / framework slots
 * (`topBar.left`/`right`, `statusBar.left`/`right`, `emptyContents`, `groupActions`).
 *
 * @ko 커스텀 DOM 및 프레임워크 슬롯(`topBar.left`/`right`, `statusBar.left`/`right`, `emptyContents`, `groupActions`)의 마운트·업데이트·클린업 생명주기를 통합 관리하는 공용 컨트롤러입니다.
 */
export class DomSlotController {
  #mountedRef: unknown = undefined;
  #usesDynamicMount = false;
  #cleanup: (() => void) | null = null;
  #update: ((arg: any) => void) | null = null;

  public get mountedRef(): unknown {
    return this.#mountedRef;
  }

  public sync(
    container: HTMLElement,
    renderer: unknown,
    domArg: unknown,
    slotProps: unknown,
    mountDynamicComponent?: DynamicComponentMounter
  ): void {
    if (!renderer) {
      this.teardown();
      return;
    }
    if (this.#mountedRef !== renderer) {
      this.teardown();
      container.innerHTML = '';
      this.#mountedRef = renderer;

      let res: any;
      if (
        mountDynamicComponent &&
        (typeof renderer === 'object' || typeof renderer === 'function')
      ) {
        this.#usesDynamicMount = true;
        res = mountDynamicComponent(renderer, container, slotProps);
      } else if (typeof renderer === 'function') {
        this.#usesDynamicMount = false;
        res = invokeDomSlotHandler(
          renderer as any,
          container,
          domArg
        );
      }

      if (typeof res === 'function') {
        this.#cleanup = res;
      } else if (res && typeof res === 'object') {
        this.#update =
          typeof res.update === 'function' ? res.update.bind(res) : null;
        this.#cleanup =
          typeof res.unmount === 'function' ? res.unmount.bind(res) : null;
      }
    } else if (this.#update) {
      this.#update(this.#usesDynamicMount ? slotProps : domArg);
    }
  }

  public teardown(): void {
    if (this.#cleanup) {
      this.#cleanup();
      this.#cleanup = null;
    }
    this.#update = null;
    this.#mountedRef = undefined;
    this.#usesDynamicMount = false;
  }
}

/**
 * Options for populating standard tab header inner content (icon, title, badge, pin, dirty dot, close button).
 *
 * @ko 표준 탭 헤더 내부 콘텐츠(아이콘·제목·배지·핀·더티닷·닫기 버튼)를 렌더링할 때 전달하는 옵션 인터페이스입니다.
 */
export interface PopulateTabContentOptions {
  title: string;
  icon?: unknown;
  badge?: string | number;
  pinned?: boolean;
  dirty?: boolean;
  isClosable: boolean;
  localeStrings: RedDokiaLocaleStrings;
  customIconBridge?: CustomIconBridge;
  doc?: Document;
  fallbackIconName?: string;
  resolveRelativeImageUrl?: boolean;
  closeIconClass?: string;
  onClose: () => void;
  onTogglePin?: () => void;
}

/**
 * Populates a tab header element with standard icon, title, optional badge, and pin / dirty / close controls.
 * Shared across `GridGroupDom`, `FloatingLayerDom`, and `PopoutWindowDom`.
 * @ko 탭 헤더 요소에 표준 아이콘·제목·배지 및 핀/더티닷/닫기 버튼을 렌더링합니다. `GridGroupDom`, `FloatingLayerDom`, `PopoutWindowDom` 3곳에서 공통 사용합니다.
 *
 * @returns Optional cleanup function if a custom framework icon portal was mounted.
 * @ko @returns 프레임워크 커스텀 아이콘 포털이 마운트된 경우 정리(cleanup) 함수.
 */
export function populateTabContent(
  tabDiv: HTMLElement,
  options: PopulateTabContentOptions
): (() => void) | undefined {
  const {
    title,
    icon,
    badge,
    pinned,
    dirty,
    isClosable,
    localeStrings,
    customIconBridge,
    doc = document,
    fallbackIconName,
    resolveRelativeImageUrl = false,
    closeIconClass = 'rd-icon-sm',
    onClose,
    onTogglePin,
  } = options;

  let iconCleanup: (() => void) | undefined;
  if (resolveRelativeImageUrl) {
    if (typeof icon === 'string' && isImageUrlIconString(icon.trim())) {
      const img = doc.createElement('img');
      try {
        img.src = new URL(icon.trim(), window.location.href).href;
      } catch {
        img.src = icon.trim();
      }
      img.alt = '';
      img.className = 'rd-tab__icon';
      img.draggable = false;
      tabDiv.appendChild(img);
    } else {
      const iconName =
        typeof icon === 'string' && icon ? icon : fallbackIconName;
      if (iconName) {
        const svg = createSvgIconElement(iconName, 'rd-tab__icon', doc);
        if (svg) tabDiv.appendChild(svg);
      }
    }
  } else {
    iconCleanup = renderIconIntoDom(
      tabDiv,
      icon ?? fallbackIconName,
      'rd-tab__icon',
      customIconBridge,
      doc
    );
  }

  const titleSpan = doc.createElement('span');
  titleSpan.className = 'rd-tab__title';
  titleSpan.textContent = title;
  tabDiv.appendChild(titleSpan);

  if (badge !== undefined && badge !== '') {
    const badgeEl = doc.createElement('span');
    badgeEl.className = 'rd-tab-badge';
    badgeEl.textContent = String(badge);
    tabDiv.appendChild(badgeEl);
  }

  if (pinned) {
    if (onTogglePin) {
      const pinBtn = doc.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = 'rd-tab__btn rd-tab__btn--pin';
      pinBtn.title = localeStrings.pinnedTooltip;
      const pinSvg = createSvgIconElement(
        'Pin',
        'rd-icon-xs rd-tab-pin-svg',
        doc
      );
      if (pinSvg) pinBtn.appendChild(pinSvg);
      pinBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        onTogglePin();
      });
      tabDiv.appendChild(pinBtn);
    } else {
      const pinSvg = createSvgIconElement('Pin', 'rd-tab-pin-svg', doc);
      if (pinSvg) tabDiv.appendChild(pinSvg);
    }
  } else if (dirty) {
    if (isClosable) {
      const dirtyBtn = doc.createElement('button');
      dirtyBtn.type = 'button';
      dirtyBtn.className = 'rd-tab__btn rd-tab__btn--dirty';
      dirtyBtn.title = localeStrings.dirtyClosableTooltip;
      const dot = doc.createElement('span');
      dot.className = 'rd-tab__dirty-dot';
      dirtyBtn.appendChild(dot);
      const xSvg = createSvgIconElement('X', 'rd-tab__dirty-close-icon', doc);
      if (xSvg) dirtyBtn.appendChild(xSvg);
      dirtyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        onClose();
      });
      tabDiv.appendChild(dirtyBtn);
    } else {
      const dotWrap = doc.createElement('span');
      dotWrap.className = 'rd-tab__btn';
      dotWrap.title = localeStrings.dirtyTooltip;
      const dot = doc.createElement('span');
      dot.className = 'rd-tab__dirty-dot';
      dotWrap.appendChild(dot);
      tabDiv.appendChild(dotWrap);
    }
  } else if (isClosable) {
    const closeBtn = doc.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'rd-tab__btn rd-tab__btn--close';
    closeBtn.title = localeStrings.closeTabTooltip;
    const xSvg = createSvgIconElement('X', closeIconClass, doc);
    if (xSvg) closeBtn.appendChild(xSvg);
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      onClose();
    });
    tabDiv.appendChild(closeBtn);
  }

  return iconCleanup;
}
