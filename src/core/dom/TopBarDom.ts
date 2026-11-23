import { createSvgIconElement } from '../icons/svgRegistry';
import type { RedDokiaTopBarMenu, RedDokiaTopBarMenuItem } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import {
  type CustomIconBridge,
  invokeDomSlotHandler,
  renderIconIntoDom,
} from './domUtils';

/**
 * Formats a menu label into DOM nodes, automatically underlining parenthesized mnemonics such as `'파일(F)'`, `'새로 만들기(N)'`, `'열기(O)...'`, or `'&File'`.
 *
 * @ko 메뉴 라벨에 `'파일(F)'`, `'새로 만들기(N)'`, `'열기(O)...'`와 같은 니모닉 단축 표기가 있을 때 괄호 안 영문자에 밑줄(`<u class="rd-mnemonic">`)을 자동 적용합니다.
 */
function appendFormattedMenuLabel(
  target: HTMLElement,
  label: string
): void {
  const parenMatch = /^(.*?)\(&?([A-Za-z])\)(.*)$/.exec(label);
  if (parenMatch) {
    const [, prefix, mnemonicChar, suffix] = parenMatch;
    target.appendChild(document.createTextNode(`${prefix}(`));
    const u = document.createElement('u');
    u.className = 'rd-mnemonic';
    u.textContent = mnemonicChar;
    target.appendChild(u);
    target.appendChild(document.createTextNode(`)${suffix}`));
    return;
  }

  const ampMatch = /^(.*?)&([A-Za-z])(.*)$/.exec(label);
  if (ampMatch) {
    const [, prefix, mnemonicChar, suffix] = ampMatch;
    if (prefix) target.appendChild(document.createTextNode(prefix));
    const u = document.createElement('u');
    u.className = 'rd-mnemonic';
    u.textContent = mnemonicChar;
    target.appendChild(u);
    if (suffix) target.appendChild(document.createTextNode(suffix));
    return;
  }

  target.textContent = label;
}

/**
 * Vanilla DOM renderer for the top workbench bar (`.rd-topbar`).
 * Renders `topBar.logoText`, `topBar.title`, declarative `topBar.menus` (with cascading submenus), `topBar.renderLeft`, and `topBar.renderRight` slot content.
 *
 * @ko 워크벤치 상단 툴바(`.rd-topbar`)를 렌더링하는 Vanilla DOM 컨트롤러입니다. `layout.topBar`에 설정된 `logoText`, `title`, 선언형 `menus`(다단계 서브메뉴 지원), `renderLeft`, `renderRight` 슬롯을 렌더링합니다.
 */
export class TopBarDom {
  #store: RedDokiaStore;
  #rootEl: HTMLElement;
  #mountDynamicComponent?: (
    comp: unknown,
    container: HTMLElement,
    initialProps: any
  ) => any;
  #customIconBridge?: CustomIconBridge;
  #headerEl: HTMLElement | null = null;
  #leftClusterEl: HTMLDivElement | null = null;
  #rightClusterEl: HTMLDivElement | null = null;

  #openMenuIndex: number | null = null;
  #iconCleanups: Array<() => void> = [];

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
    ) => any,
    customIconBridge?: CustomIconBridge
  ) {
    this.#store = store;
    this.#rootEl = rootEl;
    this.#mountDynamicComponent = mountDynamicComponent;
    this.#customIconBridge = customIconBridge;
  }

  public getCustomLeftSlotElement(): HTMLDivElement | null {
    return this.#customLeftSlotEl;
  }

  public getCustomRightSlotElement(): HTMLDivElement | null {
    return this.#customRightSlotEl;
  }

  public closeMenuDropdown(): void {
    if (this.#openMenuIndex !== null) {
      this.#openMenuIndex = null;
      this.#store.notify();
    }
  }

  public sync(
    hasCustomRightSlot: boolean,
    hasCustomLeftSlot = false
  ): void {
    this.#clearIconCleanups();
    const topBarSpec = this.#store.getActiveTopBarSpec();
    if (!topBarSpec) {
      this.#openMenuIndex = null;
      if (this.#headerEl) {
        this.#teardownCustomLeftSlot();
        this.#teardownCustomRightSlot();
        this.#headerEl.remove();
        this.#headerEl = null;
        this.#leftClusterEl = null;
        this.#rightClusterEl = null;
        this.#customLeftSlotEl = null;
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

    const { logoText, title, menus, renderLeft, renderRight } = topBarSpec;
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

      if (menus && menus.length > 0) {
        this.#leftClusterEl.appendChild(this.#renderMenuBar(menus));
      } else {
        this.#openMenuIndex = null;
      }

      const directRenderLeft = !hasCustomLeftSlot ? renderLeft : undefined;
      if (hasCustomLeftSlot || directRenderLeft) {
        if (
          !this.#customLeftSlotEl ||
          this.#mountedRenderLeftRef !== directRenderLeft
        ) {
          this.#teardownCustomLeftSlot();
          this.#customLeftSlotEl = document.createElement('div');
          this.#customLeftSlotEl.className = 'rd-topbar__left';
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
        this.#leftClusterEl.appendChild(this.#customLeftSlotEl);
      } else if (this.#customLeftSlotEl) {
        this.#teardownCustomLeftSlot();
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

  #renderMenuBar(menus: RedDokiaTopBarMenu[]): HTMLElement {
    const navEl = document.createElement('nav');
    navEl.className = 'rd-topbar__menubar';
    navEl.setAttribute('role', 'menubar');
    navEl.addEventListener('pointerdown', (e) => e.stopPropagation());

    for (let idx = 0; idx < menus.length; idx++) {
      const menu = menus[idx];
      const isOpen = this.#openMenuIndex === idx;

      const wrapEl = document.createElement('div');
      wrapEl.className = 'rd-topbar__menu-wrap';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'menuitem');
      btn.setAttribute('aria-haspopup', 'true');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.className = `rd-topbar__menu-btn${isOpen ? ' active' : ''}`;
      appendFormattedMenuLabel(btn, menu.label);

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.#openMenuIndex = this.#openMenuIndex === idx ? null : idx;
        this.#store.notify();
      });

      btn.addEventListener('pointerenter', () => {
        if (this.#openMenuIndex !== null && this.#openMenuIndex !== idx) {
          this.#openMenuIndex = idx;
          this.#store.notify();
        }
      });

      wrapEl.appendChild(btn);

      if (isOpen && menu.items.length > 0) {
        const dropdownEl = this.#renderMenuItemsList(
          menu.items,
          'rd-topbar__dropdown rd-context-menu'
        );
        wrapEl.appendChild(dropdownEl);
      }

      navEl.appendChild(wrapEl);
    }

    return navEl;
  }

  #renderMenuItemsList(
    items: RedDokiaTopBarMenuItem[],
    className: string
  ): HTMLDivElement {
    const listEl = document.createElement('div');
    listEl.className = className;
    listEl.setAttribute('role', 'menu');
    listEl.addEventListener('pointerdown', (e) => e.stopPropagation());

    const { controller } = this.#store;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const {
        label,
        icon,
        shortcut,
        disabled,
        danger,
        dividerBefore,
        items: subItems,
        action,
      } = item;
      const hasSubmenu = Boolean(subItems && subItems.length > 0);

      if (dividerBefore && i > 0) {
        const div = document.createElement('div');
        div.className = 'rd-context-divider';
        listEl.appendChild(div);
      }

      const itemWrap = document.createElement('div');
      itemWrap.className = `rd-topbar__item-wrap${
        hasSubmenu ? ' has-submenu' : ''
      }`;

      const itemBtn = document.createElement('button');
      itemBtn.type = 'button';
      itemBtn.setAttribute('role', 'menuitem');
      itemBtn.disabled = Boolean(disabled);
      itemBtn.className = `rd-context-item${danger ? ' danger' : ''}`;

      const labelWrap = document.createElement('span');
      labelWrap.className = 'rd-context-item-label';

      const iconSlot = document.createElement('span');
      iconSlot.className = 'rd-context-icon-slot';
      if (icon) {
        if (typeof icon === 'string') {
          const svg = createSvgIconElement(icon, 'rd-context-svg-icon');
          if (svg) iconSlot.appendChild(svg);
        } else {
          const cleanup = renderIconIntoDom(
            iconSlot,
            icon,
            'rd-context-svg-icon',
            this.#customIconBridge
          );
          if (cleanup) this.#iconCleanups.push(cleanup);
        }
      }
      labelWrap.appendChild(iconSlot);

      const textSpan = document.createElement('span');
      appendFormattedMenuLabel(textSpan, label);
      labelWrap.appendChild(textSpan);
      itemBtn.appendChild(labelWrap);

      if (hasSubmenu) {
        const chev = createSvgIconElement(
          'ChevronRight',
          'rd-icon-xs rd-submenu-arrow'
        );
        if (chev) itemBtn.appendChild(chev);
      } else if (shortcut) {
        const kbd = document.createElement('span');
        kbd.className = 'rd-kbd';
        kbd.textContent = shortcut;
        itemBtn.appendChild(kbd);
      }

      itemBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (disabled || hasSubmenu) return;
        this.#openMenuIndex = null;
        action?.(controller);
        this.#store.notify();
      });

      itemWrap.appendChild(itemBtn);

      if (hasSubmenu && subItems && !disabled) {
        const subMenuEl = this.#renderMenuItemsList(
          subItems,
          'rd-topbar__submenu rd-context-menu'
        );
        itemWrap.appendChild(subMenuEl);
      }

      listEl.appendChild(itemWrap);
    }

    return listEl;
  }

  #clearIconCleanups(): void {
    for (let i = 0; i < this.#iconCleanups.length; i++) {
      this.#iconCleanups[i]();
    }
    this.#iconCleanups.length = 0;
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
    this.#clearIconCleanups();
    this.#teardownCustomLeftSlot();
    this.#teardownCustomRightSlot();
    if (this.#headerEl) {
      this.#headerEl.remove();
      this.#headerEl = null;
    }
  }
}
