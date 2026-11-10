import themesCss from '../themes/themes.css?inline';
import shellCss from './rd-shell.css?inline';
import gridCss from './rd-grid.css?inline';
import overlaysCss from './rd-overlays.css?inline';

/**
 * RedDokia 코어 스타일시트 싱글톤 `<style>` 엘리먼트의 고유 DOM ID입니다 (`SPEC 94`).
 *
 * @remarks
 * `ensureRedDokiaStyles()`는 문서 내 해당 ID의 `<style>` 태그 존재 여부를 `O(1)`로 조회하여
 * 중복 주입을 원천 방지합니다.
 */
export const REDDOKIA_STYLE_ELEMENT_ID = 'reddokia-core-styles';

const REDDOKIA_BUNDLED_CSS = `${themesCss}\n${shellCss}\n${gridCss}\n${overlaysCss}`;

let cachedDefaultStyleEl: HTMLStyleElement | null = null;

function hasExternalRedDokiaStylesheet(doc: Document): boolean {
  if (typeof doc.querySelector !== 'function') return false;
  try {
    return Boolean(
      doc.querySelector(
        'link[data-reddokia-styles], style[data-reddokia-styles], link[rel="stylesheet"][href*="reddokia"][href$=".css"]'
      )
    );
  } catch {
    return false;
  }
}

/**
 * RedDokia 코어 `.rd-*` 스코프 스타일시트를 대상 `Document`의 `<head>` 최상단에 단 1회 자동 주입합니다 (`SPEC 94`).
 *
 * @remarks
 * - **Zero-Config DX**: 사용자가 별도로 `import 'reddokia/style.css'`를 작성하지 않아도
 *   `reddokia` 패키지 import 및 `<RedDokiaWorkbench />` 마운트 시점에 자동으로 호출됩니다.
 * - **사용자 커스텀 CSS 우선순위 보장**: `head.appendChild`가 아닌 `head.insertBefore(..., head.firstChild)`로
 *   `<head>` 맨 앞에 삽입하므로 호스트 앱의 커스텀 CSS 오버라이드가 `!important` 없이 항상 우선합니다.
 * - **Zero-Allocation & SSR 안전성**: 모듈 레벨 캐시(`isConnected`)로 반복 호출 시 힙 할당이 발생하지 않으며,
 *   SSR(`typeof document === 'undefined'`) 및 엄격한 CSP 환경에서도 예외 없이 안전하게 동작합니다.
 * - **수동 비활성화 호환**: 전역 플래그 `globalThis.__REDDOKIA_DISABLE_STYLE_INJECTION__ = true`가 설정되어 있거나
 *   정적 `reddokia/style.css`(`data-reddokia-styles`)가 이미 로드된 경우 중복 인라인 주입을 생략합니다.
 *
 * @param targetDoc 스타일을 주입할 대상 `Document` 객체 (생략 시 전역 `document` 사용, iframe/팝아웃 주입 시 명시 가능)
 * @returns 주입되었거나 이미 존재하는 `HTMLStyleElement`, 또는 SSR·비활성화·외부 링크 존재 시 `null`
 *
 * @example
 * ```ts
 * import { ensureRedDokiaStyles } from 'reddokia';
 *
 * // 일반 환경에서는 자동 호출되며, 커스텀 iframe 문서에 수동 주입할 때 사용할 수 있습니다.
 * ensureRedDokiaStyles(iframeElement.contentDocument ?? undefined);
 * ```
 */
export function ensureRedDokiaStyles(
  targetDoc?: Document
): HTMLStyleElement | null {
  if (
    (
      globalThis as {
        __REDDOKIA_DISABLE_STYLE_INJECTION__?: boolean;
      }
    ).__REDDOKIA_DISABLE_STYLE_INJECTION__ === true
  ) {
    return null;
  }

  const doc =
    targetDoc ?? (typeof document !== 'undefined' ? document : undefined);
  if (!doc || !doc.head) {
    return null;
  }

  const isDefaultDoc =
    typeof document !== 'undefined' && doc === document;

  if (
    isDefaultDoc &&
    cachedDefaultStyleEl &&
    cachedDefaultStyleEl.ownerDocument === doc &&
    cachedDefaultStyleEl.isConnected
  ) {
    return cachedDefaultStyleEl;
  }

  try {
    const existingById = doc.getElementById(
      REDDOKIA_STYLE_ELEMENT_ID
    ) as HTMLStyleElement | null;
    if (existingById) {
      if (isDefaultDoc) {
        cachedDefaultStyleEl = existingById;
      }
      return existingById;
    }

    if (hasExternalRedDokiaStylesheet(doc)) {
      return null;
    }

    const styleEl = doc.createElement('style');
    styleEl.id = REDDOKIA_STYLE_ELEMENT_ID;
    styleEl.setAttribute('data-reddokia-styles', 'core');
    styleEl.textContent = REDDOKIA_BUNDLED_CSS;

    if (doc.head.firstChild) {
      doc.head.insertBefore(styleEl, doc.head.firstChild);
    } else {
      doc.head.appendChild(styleEl);
    }

    if (isDefaultDoc) {
      cachedDefaultStyleEl = styleEl;
    }
    return styleEl;
  } catch {
    // 엄격한 CSP(style-src) 정책 등으로 인라인 스타일 삽입이 차단된 환경에서도 런타임 오류 방지
    return null;
  }
}
