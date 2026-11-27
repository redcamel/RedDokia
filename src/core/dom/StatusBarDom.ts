import type { RedDokiaStore } from '../RedDokiaStore';
import { invokeDomSlotHandler } from './domUtils';

/**
 * Vanilla DOM renderer for the bottom workbench StatusBar (`.rd-statusbar`).
 *
 * @ko 워크벤치 하단 상태 표시줄(`.rd-statusbar`)을 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class StatusBarDom {
  #store: RedDokiaStore;
  #rootEl: HTMLElement;
  #mountDynamicComponent?: (
    comp: unknown,
    container: HTMLElement,
    initialProps: any
  ) => any;
  #barEl: HTMLElement | null = null;
  #leftClusterEl: HTMLDivElement | null = null;
  #rightClusterEl: HTMLDivElement | null = null;

  #customLeftSlotEl: HTMLDivElement | null = null;
  #mountedLeftRef: unknown = undefined;
  #customLeftCleanup: (() => void) | null = null;
  #customLeftUpdate: ((arg: any) => void) | null = null;
  #customLeftUsesDynamicMount = false;

  #customRightSlotEl: HTMLDivElement | null = null;
  #mountedRightRef: unknown = undefined;
  #customRightCleanup: (() => void) | null = null;
  #customRightUpdate: ((arg: any) => void) | null = null;
  #customRightUsesDynamicMount = false;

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
        this.#teardownCustomLeftSlot();
        this.#teardownCustomRightSlot();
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

    if (this.#leftClusterEl) {
      const directLeft = !hasCustomLeftSlot ? left : undefined;
      if (hasCustomLeftSlot || directLeft) {
        if (
          !this.#customLeftSlotEl ||
          this.#mountedLeftRef !== directLeft
        ) {
          this.#teardownCustomLeftSlot();
          this.#customLeftSlotEl?.remove();
          this.#customLeftSlotEl = document.createElement('div');
          this.#customLeftSlotEl.className = 'rd-statusbar__left';
          this.#mountedLeftRef = directLeft;

          if (directLeft) {
            const slotProps = { controller, layoutState };
            let res: any;
            if (
              this.#mountDynamicComponent &&
              (typeof directLeft === 'object' ||
                typeof directLeft === 'function')
            ) {
              this.#customLeftUsesDynamicMount = true;
              res = this.#mountDynamicComponent(
                directLeft,
                this.#customLeftSlotEl,
                slotProps
              );
            } else if (typeof directLeft === 'function') {
              this.#customLeftUsesDynamicMount = false;
              res = invokeDomSlotHandler(
                directLeft as any,
                this.#customLeftSlotEl,
                controller,
                slotProps
              );
            }
            if (typeof res === 'function') {
              this.#customLeftCleanup = res;
            } else if (res && typeof res === 'object') {
              this.#customLeftUpdate = res.update ?? null;
              this.#customLeftCleanup = res.unmount ?? res.destroy ?? null;
            }
          }
        } else if (this.#customLeftUpdate) {
          this.#customLeftUpdate(
            this.#customLeftUsesDynamicMount
              ? { controller, layoutState }
              : controller
          );
        }
        if (this.#customLeftSlotEl.parentElement !== this.#leftClusterEl) {
          this.#leftClusterEl.appendChild(this.#customLeftSlotEl);
        }
      } else if (this.#customLeftSlotEl) {
        this.#teardownCustomLeftSlot();
        this.#customLeftSlotEl.remove();
        this.#customLeftSlotEl = null;
        this.#mountedLeftRef = undefined;
      }
    }

    if (this.#rightClusterEl) {
      const directRight = !hasCustomRightSlot ? right : undefined;

      if (hasCustomRightSlot || directRight) {
        if (
          !this.#customRightSlotEl ||
          this.#mountedRightRef !== directRight
        ) {
          this.#teardownCustomRightSlot();
          this.#customRightSlotEl?.remove();
          this.#customRightSlotEl = document.createElement('div');
          this.#customRightSlotEl.className = 'rd-statusbar__right';
          this.#mountedRightRef = directRight;

          if (directRight) {
            const slotProps = { controller, layoutState };
            let res: any;
            if (
              this.#mountDynamicComponent &&
              (typeof directRight === 'object' ||
                typeof directRight === 'function')
            ) {
              this.#customRightUsesDynamicMount = true;
              res = this.#mountDynamicComponent(
                directRight,
                this.#customRightSlotEl,
                slotProps
              );
            } else if (typeof directRight === 'function') {
              this.#customRightUsesDynamicMount = false;
              res = invokeDomSlotHandler(
                directRight as any,
                this.#customRightSlotEl,
                controller,
                slotProps
              );
            }
            if (typeof res === 'function') {
              this.#customRightCleanup = res;
            } else if (res && typeof res === 'object') {
              this.#customRightUpdate = res.update ?? null;
              this.#customRightCleanup = res.unmount ?? res.destroy ?? null;
            }
          }
        } else if (this.#customRightUpdate) {
          this.#customRightUpdate(
            this.#customRightUsesDynamicMount
              ? { controller, layoutState }
              : controller
          );
        }
        if (this.#customRightSlotEl.parentElement !== this.#rightClusterEl) {
          this.#rightClusterEl.appendChild(this.#customRightSlotEl);
        }
      } else if (this.#customRightSlotEl) {
        this.#teardownCustomRightSlot();
        this.#customRightSlotEl.remove();
        this.#customRightSlotEl = null;
        this.#mountedRightRef = undefined;
      }
    }
  }

  #teardownCustomLeftSlot(): void {
    if (this.#customLeftCleanup) {
      this.#customLeftCleanup();
      this.#customLeftCleanup = null;
    }
    this.#customLeftUpdate = null;
    this.#customLeftUsesDynamicMount = false;
  }

  #teardownCustomRightSlot(): void {
    if (this.#customRightCleanup) {
      this.#customRightCleanup();
      this.#customRightCleanup = null;
    }
    this.#customRightUpdate = null;
    this.#customRightUsesDynamicMount = false;
  }

  public destroy(): void {
    this.#teardownCustomLeftSlot();
    this.#teardownCustomRightSlot();
    if (this.#barEl) {
      this.#barEl.remove();
      this.#barEl = null;
    }
  }
}
