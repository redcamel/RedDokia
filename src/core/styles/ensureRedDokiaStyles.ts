import themesCss from '../themes/themes.css?inline';
import shellCss from './rd-shell.css?inline';
import gridCss from './rd-grid.css?inline';
import overlaysCss from './rd-overlays.css?inline';

/**
 * DOM `id` assigned to the auto-injected RedDokia core `<style>` element.
 * @ko 자동 주입되는 RedDokia 코어 `<style>` 엘리먼트의 고유 DOM `id`입니다.
 */
export const REDDOKIA_STYLE_ELEMENT_ID = 'reddokia-core-styles';

const REDDOKIA_BUNDLED_CSS = `${themesCss}\n${shellCss}\n${gridCss}\n${overlaysCss}`;

let cachedDefaultStyleEl: HTMLStyleElement | null = null;

/**
 * Checks whether the target document already loads an external or custom RedDokia stylesheet.
 * @ko 대상 문서에 외부 링크나 커스텀 RedDokia 스타일시트가 이미 존재하는지 검사합니다.
 */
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
 * Configuration options for {@link ensureRedDokiaStyles} supporting Strict CSP nonces and opt-out static CSS bundling.
 * @ko {@link ensureRedDokiaStyles}의 Strict CSP `nonce` 주입 및 정적 CSS 수동 로드를 위한 옵션 인터페이스입니다.
 */
export interface EnsureRedDokiaStylesOptions {
  /**
   * Optional CSP nonce applied to the injected `<style>` element.
   * @ko 엄격한 CSP 환경에서 자동 주입되는 `<style>` 엘리먼트에 부여할 `nonce` 값.
   */
  nonce?: string;
  /**
   * When `true`, skips inline `<style>` injection completely (use with external `reddokia/style.css`).
   * @ko `true`일 경우 인라인 `<style>` 자동 주입을 완전히 생략합니다 (외부 `reddokia/style.css` 직접 로드 시 사용).
   */
  disabled?: boolean;
}

/**
 * Injects RedDokia's core scoped `.rd-*` stylesheet into `document.head` once per document.
 * @ko 문서당 1회 `document.head` 최상단에 RedDokia 코어 `.rd-*` 스타일시트를 자동 주입합니다.
 *
 * @remarks
 * Safe to call in SSR environments (no-op when `document` is undefined) and prepends to `head` so host overrides win naturally. Can be disabled globally by setting `globalThis.__REDDOKIA_DISABLE_STYLE_INJECTION__ = true`.
 * @ko @remarks
 * SSR 환경에서 안전하게 무시되며, 호스트 앱의 커스텀 CSS 오버라이드가 우선 적용되도록 `head` 최상단에 삽입합니다. `globalThis.__REDDOKIA_DISABLE_STYLE_INJECTION__ = true` 설정으로 자동 주입을 비활성화할 수 있습니다.
 *
 * @param targetDoc - Optional target `Document` (e.g. pop-out window). Defaults to global `document`.
 * @ko @param targetDoc - 스타일을 주입할 대상 `Document` (예: 팝아웃 윈도우). 기본값은 전역 `document`.
 * @param options - Optional CSP `nonce` and injection disable flags.
 * @ko @param options - 선택적 CSP `nonce` 및 자동 주입 비활성화 옵션.
 * @returns The injected or existing `<style>` element, or `null` when skipped or in SSR.
 * @ko @returns 주입되었거나 이미 존재하는 `<style>` 엘리먼트 (생략되었거나 SSR 환경인 경우 `null`).
 */
export function ensureRedDokiaStyles(
  targetDoc?: Document,
  options?: EnsureRedDokiaStylesOptions
): HTMLStyleElement | null {
  if (
    options?.disabled === true ||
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
  const nonce = options?.nonce;

  if (
    isDefaultDoc &&
    cachedDefaultStyleEl &&
    cachedDefaultStyleEl.ownerDocument === doc &&
    cachedDefaultStyleEl.isConnected
  ) {
    if (cachedDefaultStyleEl.textContent !== REDDOKIA_BUNDLED_CSS) {
      cachedDefaultStyleEl.textContent = REDDOKIA_BUNDLED_CSS;
    }
    if (nonce) {
      cachedDefaultStyleEl.setAttribute('nonce', nonce);
    }
    return cachedDefaultStyleEl;
  }

  try {
    const existingById = doc.getElementById(
      REDDOKIA_STYLE_ELEMENT_ID
    ) as HTMLStyleElement | null;
    if (existingById) {
      if (existingById.textContent !== REDDOKIA_BUNDLED_CSS) {
        existingById.textContent = REDDOKIA_BUNDLED_CSS;
      }
      if (nonce) {
        existingById.setAttribute('nonce', nonce);
      }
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
    if (nonce) {
      styleEl.setAttribute('nonce', nonce);
    }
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
    // Ignore style injection errors
    return null;
  }
}
