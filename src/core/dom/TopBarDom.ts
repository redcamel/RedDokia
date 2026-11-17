import type { RedDokiaStore } from '../RedDokiaStore';
import { invokeDomSlotHandler } from './domUtils';

/**
 * Vanilla DOM renderer for the top workbench bar (`.rd-topbar`).
 * Renders only explicitly configured `logoText`, `title`, and `renderTopBarRight` slot content.
 *
 * @ko 워크벤치 상단 툴바(`.rd-topbar`)를 렌더링하는 Vanilla DOM 컨트롤러입니다. 사용자가 명시적으로 설정한 `logoText`, `title`, `renderTopBarRight` 슬롯만 깔끔하게 렌더링합니다.
 */
export class TopBarDom {
  #store: RedDokiaStore;
  #rootEl: HTMLElement;
  #headerEl: HTMLElement | null = null;
  #leftClusterEl: HTMLDivElement | null = null;
  #rightClusterEl: HTMLDivElement | null = null;
  #customRightSlotEl: HTMLDivElement | null = null;
  #customSlotCleanup: (() => void) | null = null;
  #customSlotUpdate: ((ctrl: RedDokiaStore['controller']) => void) | null =
    null;

  constructor(store: RedDokiaStore, rootEl: HTMLElement) {
    this.#store = store;
    this.#rootEl = rootEl;
  }

  public getCustomRightSlotElement(): HTMLDivElement | null {
    return this.#customRightSlotEl;
  }

  public sync(hasCustomRightSlot: boolean): void {
    const showTopBar = this.#store.isTopBarEnabled();
    if (!showTopBar) {
      if (this.#headerEl) {
        this.#teardownCustomSlot();
        this.#headerEl.remove();
        this.#headerEl = null;
        this.#leftClusterEl = null;
        this.#rightClusterEl = null;
        this.#customRightSlotEl = null;
      }
      return;
    }

    if (!this.#headerEl) {
      this.#headerEl = document.createElement('header');
      this.#headerEl.className = 'rd-topbar';

      this.#leftClusterEl = document.createElement('div');
      this.#leftClusterEl.className = 'rd-topbar__left';
      this.#headerEl.appendChild(this.#leftClusterEl);

      this.#rightClusterEl = document.createElement('div');
      this.#rightClusterEl.className = 'rd-topbar__right';
      this.#headerEl.appendChild(this.#rightClusterEl);

      this.#rootEl.insertBefore(this.#headerEl, this.#rootEl.firstChild);
    }

    const { logoText, title, renderTopBarRight } = this.#store.options;
    const { controller } = this.#store;

    if (this.#leftClusterEl) {
      this.#leftClusterEl.innerHTML = '';

      if (logoText) {
        const logo = document.createElement('div');
        logo.className = 'rd-topbar__logo';
        logo.textContent = logoText;
        this.#leftClusterEl.appendChild(logo);
      }

      if (title) {
        const titleSpan = document.createElement('span');
        titleSpan.className = 'rd-topbar__title';
        titleSpan.textContent = title;
        this.#leftClusterEl.appendChild(titleSpan);
      }
    }

    if (this.#rightClusterEl) {
      this.#rightClusterEl.innerHTML = '';

      const topRightSlotFn =
        !hasCustomRightSlot && typeof renderTopBarRight === 'function'
          ? (renderTopBarRight as any)
          : undefined;

      if (hasCustomRightSlot || topRightSlotFn) {
        if (!this.#customRightSlotEl) {
          this.#customRightSlotEl = document.createElement('div');
          this.#customRightSlotEl.className = 'rd-topbar__right';
          if (topRightSlotFn) {
            const res = invokeDomSlotHandler(
              topRightSlotFn,
              this.#customRightSlotEl,
              controller,
              { controller }
            );
            if (typeof res === 'function') {
              this.#customSlotCleanup = res;
            } else if (res && typeof res === 'object') {
              this.#customSlotUpdate = res.update ?? null;
              this.#customSlotCleanup = res.unmount ?? null;
            }
          }
        } else if (this.#customSlotUpdate) {
          this.#customSlotUpdate(controller);
        }
        this.#rightClusterEl.appendChild(this.#customRightSlotEl);
      } else if (this.#customRightSlotEl) {
        this.#teardownCustomSlot();
        this.#customRightSlotEl = null;
      }
    }
  }

  #teardownCustomSlot(): void {
    if (this.#customSlotCleanup) {
      this.#customSlotCleanup();
      this.#customSlotCleanup = null;
    }
    this.#customSlotUpdate = null;
  }

  public destroy(): void {
    this.#teardownCustomSlot();
    if (this.#headerEl) {
      this.#headerEl.remove();
      this.#headerEl = null;
    }
  }
}
