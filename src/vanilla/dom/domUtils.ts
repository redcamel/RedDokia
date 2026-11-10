import {
  createSvgIconElement,
  isValidViewIconValue,
} from '../../core/icons/svgRegistry';
import type { RedDokiaTheme } from '../../core/types';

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
 *
 * @param targetParent - Destination parent element
 * @param nodeToMove - Persistent element to reparent
 * @ko 브라우저가 `Element.prototype.moveBefore`를 지원할 경우 `<iframe>`, 포커스, 애니메이션 상태를 잃지 않고 영구 DOM 노드를 대상 부모로 이동하며, 미지원 환경이나 교차 문서(Pop-out) 이동 시 `appendChild`로 안전하게 폴백합니다.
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
      // Fallback to appendChild if moveBefore is rejected
    }
  }
  targetParent.appendChild(nodeToMove);
}

/**
 * Scrolls a newly selected tab button into view within its horizontal tab strip without scrolling the outer page.
 *
 * @param tabEl - Active tab button element
 * @ko 선택된 활성 탭을 외부 페이지 스크롤 점프 없이 탭 스트립 컨테이너 내부에서만 보이도록 스크롤합니다.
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
    // Older browsers or test harnesses that do not accept options object
  }
}

/**
 * Renders a built-in SVG icon, DOM node, or framework-bridged custom icon inside `container`.
 *
 * @returns Optional cleanup function if a custom framework icon portal was mounted
 * @ko 내장 SVG 아이콘 이름, DOM 노드, 또는 프레임워크 커스텀 아이콘 브릿지를 통해 `container` 내부에 아이콘을 마운트합니다.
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
 * Applies `--rd-*` theme custom properties and inline style overrides to the `.reddokia-root` element.
 *
 * @ko `.reddokia-root` 엘리먼트에 `--rd-*` 테마 CSS 변수와 인라인 스타일을 적용합니다.
 */
export function applyThemeCssVars(
  rootEl: HTMLElement,
  theme: RedDokiaTheme,
  inlineStyle?: Partial<CSSStyleDeclaration> | Record<string, unknown>
): void {
  rootEl.setAttribute('data-reddokia-theme', theme.id);
  rootEl.style.setProperty('--rd-island-gap', `${theme.islandGap}px`);

  const setOrRemove = (prop: string, val?: string) => {
    if (val) {
      rootEl.style.setProperty(prop, val);
    } else {
      rootEl.style.removeProperty(prop);
    }
  };

  setOrRemove('--rd-shell-bg', theme.shellBg);
  setOrRemove('--rd-toolbar-bg', theme.toolbarBg);
  setOrRemove('--rd-stripe-bg', theme.stripeBg);
  setOrRemove('--rd-group-header-bg', theme.groupHeaderBg);
  setOrRemove('--rd-editor-bg', theme.editorBg);
  setOrRemove('--rd-panel-bg', theme.panelBg);
  setOrRemove('--rd-border', theme.border);
  setOrRemove('--rd-accent', theme.accent);
  setOrRemove('--rd-accent-teal', theme.accentTeal);
  setOrRemove('--rd-text-main', theme.textMain);
  setOrRemove('--rd-text-muted', theme.textMuted);
  setOrRemove('--rd-tab-active-bg', theme.tabActiveBg);
  setOrRemove('--rd-island-radius', theme.islandRadius);
  setOrRemove('--rd-font-sans', theme.fontSans);
  setOrRemove('--rd-font-mono', theme.fontMono);
  setOrRemove('--rd-color-warning', theme.colorWarning);
  setOrRemove('--rd-color-success', theme.colorSuccess);
  setOrRemove('--rd-color-danger', theme.colorDanger);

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
