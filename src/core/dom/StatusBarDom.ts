import type { RedDokiaStore } from '../RedDokiaStore';
import {
  DomSlotController,
  type DynamicComponentMounter,
} from './domUtils';

/**
 * Vanilla DOM renderer for the bottom workbench StatusBar (`.rd-statusbar`).
 *
 * @ko 워크벤치 하단 상태 표시줄(`.rd-statusbar`)을 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class StatusBarDom {
  #store: RedDokiaStore;
  #rootEl: HTMLElement;
  #mountDynamicComponent?: DynamicComponentMounter;
  #barEl: HTMLElement | null = null;
  #leftClusterEl: HTMLDivElement | null = null;
  #rightClusterEl: HTMLDivElement | null = null;

  #customLeftSlotEl: HTMLDivElement | null = null;
  #leftSlot = new DomSlotController();

  #customRightSlotEl: HTMLDivElement | null = null;
  #rightSlot = new DomSlotController();

  constructor(
    store: RedDokiaStore,
    rootEl: HTMLElement,
    mountDynamicComponent?: DynamicComponentMounter
  ) {
    this.#store = store;
    this.#rootEl = rootEl;
    this.#mountDynamicComponent = mountDynamicComponent;
  }

  public getCustomLeftSlotElement(): HTMLDivElement | null {
    return this.#customLeftSlotEl;
  }

  public getCustomRightSlotElement(): HTMLDivElement | null {
    return this.#customRightSlotEl;
  }

  public sync(
    hasCustomRightSlot: boolean,
    hasCustomLeftSlot = false
  ): void {
    const statusBarSchema = this.#store.getActiveStatusBarSchema();

    if (!statusBarSchema) {
      if (this.#barEl) {
        this.#leftSlot.teardown();
        this.#rightSlot.teardown();
        this.#barEl.remove();
        this.#barEl = null;
        this.#leftClusterEl = null;
        this.#rightClusterEl = null;
        this.#customLeftSlotEl = null;
        this.#customRightSlotEl = null;
      }
      return;
    }

    if (!this.#barEl) {
      this.#barEl = document.createElement('footer');
      this.#barEl.className = 'rd-statusbar';

      this.#leftClusterEl = document.createElement('div');
      this.#leftClusterEl.className = 'rd-statusbar__left';
      this.#barEl.appendChild(this.#leftClusterEl);

      this.#rightClusterEl = document.createElement('div');
      this.#rightClusterEl.className = 'rd-statusbar__right';
      this.#barEl.appendChild(this.#rightClusterEl);

      this.#rootEl.appendChild(this.#barEl);
    }

    const { left, right } = statusBarSchema;
    const { controller, layoutState } = this.#store;
    const slotProps = { controller, layoutState };

    if (this.#leftClusterEl) {
      const directLeft = !hasCustomLeftSlot ? left : undefined;
      if (hasCustomLeftSlot || directLeft) {
        if (!this.#customLeftSlotEl) {
          this.#customLeftSlotEl = document.createElement('div');
          this.#customLeftSlotEl.className = 'rd-statusbar__left';
        }
        this.#leftSlot.sync(
          this.#customLeftSlotEl,
          directLeft,
          controller,
          slotProps,
          this.#mountDynamicComponent
        );
        if (this.#customLeftSlotEl.parentElement !== this.#leftClusterEl) {
          this.#leftClusterEl.appendChild(this.#customLeftSlotEl);
        }
      } else if (this.#customLeftSlotEl) {
        this.#leftSlot.teardown();
        this.#customLeftSlotEl.remove();
        this.#customLeftSlotEl = null;
      }
    }

    if (this.#rightClusterEl) {
      const directRight = !hasCustomRightSlot ? right : undefined;
      if (hasCustomRightSlot || directRight) {
        if (!this.#customRightSlotEl) {
          this.#customRightSlotEl = document.createElement('div');
          this.#customRightSlotEl.className = 'rd-statusbar__right';
        }
        this.#rightSlot.sync(
          this.#customRightSlotEl,
          directRight,
          controller,
          slotProps,
          this.#mountDynamicComponent
        );
        if (this.#customRightSlotEl.parentElement !== this.#rightClusterEl) {
          this.#rightClusterEl.appendChild(this.#customRightSlotEl);
        }
      } else if (this.#customRightSlotEl) {
        this.#rightSlot.teardown();
        this.#customRightSlotEl.remove();
        this.#customRightSlotEl = null;
      }
    }
  }

  public destroy(): void {
    this.#leftSlot.teardown();
    this.#rightSlot.teardown();
    if (this.#barEl) {
      this.#barEl.remove();
      this.#barEl = null;
    }
  }
}
