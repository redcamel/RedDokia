import type { RedDokiaStore } from '../RedDokiaStore';
import { invokeDomSlotHandler } from './domUtils';

/**
 * Vanilla DOM renderer for the top workbench bar (`.rd-topbar`).
 * Renders only explicitly configured `topBar.logoText`, `topBar.title`, and `topBar.renderRight` slot content.
 *
 * @ko 워크벤치 상단 툴바(`.rd-topbar`)를 렌더링하는 Vanilla DOM 컨트롤러입니다. `layout.topBar`에 설정된 `logoText`, `title`, `renderRight` 슬롯만 깔끔하게 렌더링합니다.
 */
export class TopBarDom {
  #store: RedDokiaStore;
  #rootEl: HTMLElement;
  #mountDynamicComponent?: (
    comp: unknown,
    container: HTMLElement,
    initialProps: any
  ) => any;
  #headerEl: HTMLElement | null = null;
  #leftClusterEl: HTMLDivElement | null = null;
  #rightClusterEl: HTMLDivElement | null = null;
  #customRightSlotEl: HTMLDivElement | null = null;
  #mountedRenderRightRef: unknown = undefined;
  #customSlotCleanup: (() => void) | null = null;
  #customSlotUpdate: ((arg: any) => void) | null = null;
  #customSlotUsesDynamicMount = false;

  constructor(
    store: RedDokiaStore,
    rootEl: HTMLElement,
    mountDynamicComponent?: (
      comp: unknown,
      container: HTMLElement,
      initialProps: any
    ) => any
  ) {
    this.#store = store;
    this.#rootEl = rootEl;
    this.#mountDynamicComponent = mountDynamicComponent;
  }

  public getCustomRightSlotElement(): HTMLDivElement | null {
    return this.#customRightSlotEl;
  }

  public sync(hasCustomRightSlot: boolean): void {
    const topBarSpec = this.#store.getActiveTopBarSpec();
    if (!topBarSpec) {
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

    const { logoText, title, renderRight } = topBarSpec;
    const { controller, layoutState } = this.#store;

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

      const directRenderRight = !hasCustomRightSlot ? renderRight : undefined;

      if (hasCustomRightSlot || directRenderRight) {
        if (
          !this.#customRightSlotEl ||
          this.#mountedRenderRightRef !== directRenderRight
        ) {
          this.#teardownCustomSlot();
          this.#customRightSlotEl = document.createElement('div');
          this.#customRightSlotEl.className = 'rd-topbar__right';
          this.#mountedRenderRightRef = directRenderRight;

          if (directRenderRight) {
            const slotProps = { controller, layoutState };
            let res: any;
            if (
              this.#mountDynamicComponent &&
              (typeof directRenderRight === 'object' ||
                typeof directRenderRight === 'function')
            ) {
              this.#customSlotUsesDynamicMount = true;
              res = this.#mountDynamicComponent(
                directRenderRight,
                this.#customRightSlotEl,
                slotProps
              );
            } else if (typeof directRenderRight === 'function') {
              this.#customSlotUsesDynamicMount = false;
              res = invokeDomSlotHandler(
                directRenderRight as any,
                this.#customRightSlotEl,
                controller,
                slotProps
              );
            }
            if (typeof res === 'function') {
              this.#customSlotCleanup = res;
            } else if (res && typeof res === 'object') {
              this.#customSlotUpdate = res.update ?? null;
              this.#customSlotCleanup = res.unmount ?? res.destroy ?? null;
            }
          }
        } else if (this.#customSlotUpdate) {
          this.#customSlotUpdate(
            this.#customSlotUsesDynamicMount
              ? { controller, layoutState }
              : controller
          );
        }
        this.#rightClusterEl.appendChild(this.#customRightSlotEl);
      } else if (this.#customRightSlotEl) {
        this.#teardownCustomSlot();
        this.#customRightSlotEl = null;
        this.#mountedRenderRightRef = undefined;
      }
    }
  }

  #teardownCustomSlot(): void {
    if (this.#customSlotCleanup) {
      this.#customSlotCleanup();
      this.#customSlotCleanup = null;
    }
    this.#customSlotUpdate = null;
    this.#customSlotUsesDynamicMount = false;
  }

  public destroy(): void {
    this.#teardownCustomSlot();
    if (this.#headerEl) {
      this.#headerEl.remove();
      this.#headerEl = null;
    }
  }
}
