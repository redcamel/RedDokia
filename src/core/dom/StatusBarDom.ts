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
  #mountedRenderLeftRef: unknown = undefined;
  #customLeftCleanup: (() => void) | null = null;
  #customLeftUpdate: ((arg: any) => void) | null = null;
  #customLeftUsesDynamicMount = false;

  #customRightSlotEl: HTMLDivElement | null = null;
  #mountedRenderRightRef: unknown = undefined;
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
    const statusBarSpec = this.#store.getActiveStatusBarSchema();

    if (!statusBarSpec) {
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

    const { renderLeft, renderRight } = statusBarSpec;
    const { controller, layoutState } = this.#store;

    if (this.#leftClusterEl) {
      const directRenderLeft = !hasCustomLeftSlot ? renderLeft : undefined;
      if (hasCustomLeftSlot || directRenderLeft) {
        if (
          !this.#customLeftSlotEl ||
          this.#mountedRenderLeftRef !== directRenderLeft
        ) {
          this.#teardownCustomLeftSlot();
          this.#customLeftSlotEl?.remove();
          this.#customLeftSlotEl = document.createElement('div');
          this.#customLeftSlotEl.className = 'rd-statusbar__left';
          this.#mountedRenderLeftRef = directRenderLeft;

          if (directRenderLeft) {
            const slotProps = { controller, layoutState };
            let res: any;
            if (
              this.#mountDynamicComponent &&
              (typeof directRenderLeft === 'object' ||
                typeof directRenderLeft === 'function')
            ) {
              this.#customLeftUsesDynamicMount = true;
              res = this.#mountDynamicComponent(
                directRenderLeft,
                this.#customLeftSlotEl,
                slotProps
              );
            } else if (typeof directRenderLeft === 'function') {
              this.#customLeftUsesDynamicMount = false;
              res = invokeDomSlotHandler(
                directRenderLeft as any,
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
        this.#mountedRenderLeftRef = undefined;
      }
    }

    if (this.#rightClusterEl) {
      const directRenderRight = !hasCustomRightSlot ? renderRight : undefined;

      if (hasCustomRightSlot || directRenderRight) {
        if (
          !this.#customRightSlotEl ||
          this.#mountedRenderRightRef !== directRenderRight
        ) {
          this.#teardownCustomRightSlot();
          this.#customRightSlotEl?.remove();
          this.#customRightSlotEl = document.createElement('div');
          this.#customRightSlotEl.className = 'rd-statusbar__right';
          this.#mountedRenderRightRef = directRenderRight;

          if (directRenderRight) {
            const slotProps = { controller, layoutState };
            let res: any;
            if (
              this.#mountDynamicComponent &&
              (typeof directRenderRight === 'object' ||
                typeof directRenderRight === 'function')
            ) {
              this.#customRightUsesDynamicMount = true;
              res = this.#mountDynamicComponent(
                directRenderRight,
                this.#customRightSlotEl,
                slotProps
              );
            } else if (typeof directRenderRight === 'function') {
              this.#customRightUsesDynamicMount = false;
              res = invokeDomSlotHandler(
                directRenderRight as any,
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
        this.#mountedRenderRightRef = undefined;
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
