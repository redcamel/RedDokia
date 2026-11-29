import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RedDokia } from '../../../src/core/RedDokiaEngine';
import type { RedDokiaResizeEvent } from '../../../src/core/types';

type ListenerFn = (event: any) => void;

class FakeClassList {
  #el: FakeElement;
  constructor(el: FakeElement) {
    this.#el = el;
  }
  add(...tokens: string[]) {
    const set = new Set(this.#el.className.split(/\s+/).filter(Boolean));
    for (const t of tokens) set.add(t);
    this.#el.className = Array.from(set).join(' ');
  }
  remove(...tokens: string[]) {
    const set = new Set(this.#el.className.split(/\s+/).filter(Boolean));
    for (const t of tokens) set.delete(t);
    this.#el.className = Array.from(set).join(' ');
  }
  contains(token: string) {
    return this.#el.className.split(/\s+/).includes(token);
  }
  toggle(token: string, force?: boolean) {
    const has = this.contains(token);
    const shouldHave = force !== undefined ? force : !has;
    if (shouldHave) this.add(token);
    else this.remove(token);
    return shouldHave;
  }
}

class FakeStyle {
  #props = new Map<string, string>();
  [key: string]: any;

  setProperty(name: string, value: string) {
    this.#props.set(name, value);
  }
  removeProperty(name: string) {
    this.#props.delete(name);
  }
  getPropertyValue(name: string) {
    return this.#props.get(name) ?? '';
  }
}

class FakeNode {
  parentElement: FakeElement | null = null;
  parentNode: FakeElement | null = null;
  ownerDocument: FakeDocument;
  children: FakeElement[] = [];
  childNodes: FakeNode[] = [];

  constructor(doc: FakeDocument) {
    this.ownerDocument = doc;
  }

  get firstChild(): FakeNode | null {
    return this.childNodes[0] ?? null;
  }

  get isConnected(): boolean {
    let cur: FakeNode | null = this;
    while (cur) {
      if (cur === this.ownerDocument.body || cur === this.ownerDocument.head) {
        return true;
      }
      cur = cur.parentNode;
    }
    return false;
  }

  appendChild<T extends FakeNode>(child: T): T {
    if (child.parentNode) {
      child.parentNode.removeChild(child);
    }
    child.parentNode = this as unknown as FakeElement;
    child.parentElement = this as unknown as FakeElement;
    this.childNodes.push(child);
    if (child instanceof FakeElement) {
      this.children.push(child);
    }
    return child;
  }

  insertBefore<T extends FakeNode>(child: T, ref: FakeNode | null): T {
    if (!ref) return this.appendChild(child);
    if (child.parentNode) {
      child.parentNode.removeChild(child);
    }
    child.parentNode = this as unknown as FakeElement;
    child.parentElement = this as unknown as FakeElement;
    const nodeIdx = this.childNodes.indexOf(ref);
    if (nodeIdx >= 0) this.childNodes.splice(nodeIdx, 0, child);
    else this.childNodes.push(child);
    if (child instanceof FakeElement) {
      const elIdx =
        ref instanceof FakeElement ? this.children.indexOf(ref) : -1;
      if (elIdx >= 0) this.children.splice(elIdx, 0, child);
      else this.children.push(child);
    }
    return child;
  }

  removeChild<T extends FakeNode>(child: T): T {
    const idx = this.childNodes.indexOf(child);
    if (idx >= 0) this.childNodes.splice(idx, 1);
    if (child instanceof FakeElement) {
      const elIdx = this.children.indexOf(child);
      if (elIdx >= 0) this.children.splice(elIdx, 1);
    }
    child.parentNode = null;
    child.parentElement = null;
    return child;
  }

  remove(): void {
    this.parentNode?.removeChild(this);
  }

  contains(target: FakeNode | null): boolean {
    let cur = target;
    while (cur) {
      if (cur === this) return true;
      cur = cur.parentNode;
    }
    return false;
  }

  cloneNode(): FakeNode {
    return new FakeNode(this.ownerDocument);
  }
}

class FakeElement extends FakeNode {
  tagName: string;
  id = '';
  className = '';
  title = '';
  type = '';
  draggable = false;
  tabIndex = 0;
  style = new FakeStyle();
  classList: FakeClassList;
  #attrs = new Map<string, string>();
  #listeners = new Map<string, Set<ListenerFn>>();
  #textContent = '';
  clientWidth = 0;
  clientHeight = 0;
  scrollLeft = 0;
  scrollWidth = 0;
  #rect = { top: 0, left: 0, width: 0, height: 0, right: 0, bottom: 0 };

  constructor(tagName: string, doc: FakeDocument) {
    super(doc);
    this.tagName = tagName.toUpperCase();
    this.classList = new FakeClassList(this);
  }

  get textContent(): string {
    return this.#textContent;
  }
  set textContent(val: string) {
    this.#textContent = String(val ?? '');
    if (this.#textContent === '') {
      while (this.childNodes.length > 0) {
        this.removeChild(this.childNodes[0]);
      }
    }
  }

  get innerHTML(): string {
    return this.#textContent;
  }
  set innerHTML(val: string) {
    this.#textContent = String(val ?? '');
    while (this.childNodes.length > 0) {
      this.removeChild(this.childNodes[0]);
    }
  }

  setRect(width: number, height: number, left = 0, top = 0): void {
    this.clientWidth = width;
    this.clientHeight = height;
    this.#rect = {
      top,
      left,
      width,
      height,
      right: left + width,
      bottom: top + height,
    };
  }

  getBoundingClientRect() {
    if (this.#rect.width > 0 || this.#rect.height > 0) {
      return { ...this.#rect };
    }
    // Inherit stage dimensions from nearest sized ancestor when flex-stretched
    let cur = this.parentElement;
    while (cur) {
      if (cur.#rect.width > 0 || cur.#rect.height > 0) {
        return { ...cur.#rect };
      }
      cur = cur.parentElement;
    }
    return { ...this.#rect };
  }

  setAttribute(name: string, value: string): void {
    const strVal = String(value);
    this.#attrs.set(name, strVal);
    if (name === 'id') this.id = strVal;
    if (name === 'class') this.className = strVal;
  }

  getAttribute(name: string): string | null {
    if (name === 'id') return this.id || null;
    if (name === 'class') return this.className || null;
    return this.#attrs.get(name) ?? null;
  }

  removeAttribute(name: string): void {
    this.#attrs.delete(name);
    if (name === 'id') this.id = '';
    if (name === 'class') this.className = '';
  }

  hasAttribute(name: string): boolean {
    return this.#attrs.has(name);
  }

  addEventListener(type: string, listener: ListenerFn): void {
    let set = this.#listeners.get(type);
    if (!set) {
      set = new Set();
      this.#listeners.set(type, set);
    }
    set.add(listener);
  }

  removeEventListener(type: string, listener: ListenerFn): void {
    this.#listeners.get(type)?.delete(listener);
  }

  dispatchEvent(event: Record<string, any>): boolean {
    const ev: Record<string, any> = {
      preventDefault() {},
      stopPropagation() {},
      target: this,
      currentTarget: this,
      ...event,
    };
    const set = this.#listeners.get(ev.type);
    if (set) {
      for (const fn of Array.from(set)) {
        fn(ev);
      }
    }
    return true;
  }

  matchesSelector(selector: string): boolean {
    if (selector.startsWith('.')) {
      return this.classList.contains(selector.slice(1));
    }
    const attrMatch = selector.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);
    if (attrMatch) {
      const [, attr, val] = attrMatch;
      return val !== undefined
        ? this.getAttribute(attr) === val
        : this.hasAttribute(attr);
    }
    return this.tagName.toLowerCase() === selector.toLowerCase();
  }

  querySelectorAll(selector: string): FakeElement[] {
    const out: FakeElement[] = [];
    const walk = (el: FakeElement) => {
      for (const child of el.children) {
        if (child.matchesSelector(selector)) out.push(child);
        walk(child);
      }
    };
    walk(this);
    return out;
  }

  querySelector(selector: string): FakeElement | null {
    return this.querySelectorAll(selector)[0] ?? null;
  }

  scrollIntoView(): void {
    // No-op in headless fake DOM
  }

  override cloneNode(): FakeElement {
    const clone = new FakeElement(this.tagName, this.ownerDocument);
    clone.className = this.className;
    return clone;
  }
}

class FakeDocument {
  head: FakeElement;
  body: FakeElement;
  #listeners = new Map<string, Set<ListenerFn>>();

  constructor() {
    this.head = new FakeElement('head', this);
    this.body = new FakeElement('body', this);
  }

  createElement(tag: string): FakeElement {
    return new FakeElement(tag, this);
  }

  createElementNS(_ns: string, tag: string): FakeElement {
    return new FakeElement(tag, this);
  }

  getElementById(id: string): FakeElement | null {
    const search = (root: FakeElement): FakeElement | null => {
      if (root.id === id) return root;
      for (const child of root.children) {
        const found = search(child);
        if (found) return found;
      }
      return null;
    };
    return search(this.head) ?? search(this.body);
  }

  querySelector(selector: string): FakeElement | null {
    return (
      this.head.querySelector(selector) ?? this.body.querySelector(selector)
    );
  }

  addEventListener(type: string, listener: ListenerFn): void {
    let set = this.#listeners.get(type);
    if (!set) {
      set = new Set();
      this.#listeners.set(type, set);
    }
    set.add(listener);
  }

  removeEventListener(type: string, listener: ListenerFn): void {
    this.#listeners.get(type)?.delete(listener);
  }
}

class FakeWindow {
  location = { href: 'http://localhost/' };
  #listeners = new Map<string, Set<ListenerFn>>();

  addEventListener(type: string, listener: ListenerFn): void {
    let set = this.#listeners.get(type);
    if (!set) {
      set = new Set();
      this.#listeners.set(type, set);
    }
    set.add(listener);
  }

  removeEventListener(type: string, listener: ListenerFn): void {
    this.#listeners.get(type)?.delete(listener);
  }

  dispatchEvent(event: Record<string, any>): boolean {
    const set = this.#listeners.get(event.type);
    if (set) {
      for (const fn of Array.from(set)) {
        fn(event);
      }
    }
    return true;
  }
}

interface MockResizeObserverRecord {
  callback: (entries: Array<{ contentRect: { width: number; height: number } }>) => void;
  observed: FakeElement[];
  disconnect: ReturnType<typeof vi.fn>;
  trigger: (width: number, height: number) => void;
}

describe('RedDokia engine lifecycle & onViewResize', () => {
  let fakeDoc: FakeDocument;
  let fakeWin: FakeWindow;
  let observerRecords: MockResizeObserverRecord[];
  let rafQueue: Array<{ id: number; cb: FrameRequestCallback }>;
  let nextRafId: number;
  let prevGlobals: {
    document: unknown;
    window: unknown;
    Node: unknown;
    HTMLElement: unknown;
    ResizeObserver: unknown;
    requestAnimationFrame: unknown;
    cancelAnimationFrame: unknown;
  };

  function flushRaf(): void {
    const pending = rafQueue.splice(0, rafQueue.length);
    for (const item of pending) {
      item.cb(16);
    }
  }

  function createSizedContainer(width: number, height: number): HTMLElement {
    const container = fakeDoc.createElement('div');
    container.setRect(width, height);
    fakeDoc.body.appendChild(container);
    return container as unknown as HTMLElement;
  }

  beforeEach(() => {
    prevGlobals = {
      document: (globalThis as any).document,
      window: (globalThis as any).window,
      Node: (globalThis as any).Node,
      HTMLElement: (globalThis as any).HTMLElement,
      ResizeObserver: (globalThis as any).ResizeObserver,
      requestAnimationFrame: (globalThis as any).requestAnimationFrame,
      cancelAnimationFrame: (globalThis as any).cancelAnimationFrame,
    };

    fakeDoc = new FakeDocument();
    fakeWin = new FakeWindow();
    observerRecords = [];
    rafQueue = [];
    nextRafId = 1;

    class MockResizeObserver {
      #record: MockResizeObserverRecord;
      constructor(
        cb: (entries: Array<{ contentRect: { width: number; height: number } }>) => void
      ) {
        const observed: FakeElement[] = [];
        const disconnect = vi.fn();
        this.#record = {
          callback: cb,
          observed,
          disconnect,
          trigger: (width: number, height: number) => {
            for (const el of observed) {
              el.setRect(width, height);
            }
            cb([{ contentRect: { width, height } }]);
          },
        };
        observerRecords.push(this.#record);
      }
      observe(target: FakeElement) {
        this.#record.observed.push(target);
      }
      unobserve(target: FakeElement) {
        const idx = this.#record.observed.indexOf(target);
        if (idx >= 0) this.#record.observed.splice(idx, 1);
      }
      disconnect() {
        (this.#record.disconnect as () => void)();
      }
    }

    (globalThis as any).document = fakeDoc;
    (globalThis as any).window = fakeWin;
    (globalThis as any).Node = FakeNode;
    (globalThis as any).HTMLElement = FakeElement;
    (globalThis as any).ResizeObserver = MockResizeObserver;
    (globalThis as any).requestAnimationFrame = (cb: FrameRequestCallback) => {
      const id = nextRafId++;
      rafQueue.push({ id, cb });
      return id;
    };
    (globalThis as any).cancelAnimationFrame = (id: number) => {
      const idx = rafQueue.findIndex((item) => item.id === id);
      if (idx >= 0) rafQueue.splice(idx, 1);
    };
  });

  afterEach(() => {
    (globalThis as any).document = prevGlobals.document;
    (globalThis as any).window = prevGlobals.window;
    (globalThis as any).Node = prevGlobals.Node;
    (globalThis as any).HTMLElement = prevGlobals.HTMLElement;
    (globalThis as any).ResizeObserver = prevGlobals.ResizeObserver;
    (globalThis as any).requestAnimationFrame = prevGlobals.requestAnimationFrame;
    (globalThis as any).cancelAnimationFrame = prevGlobals.cancelAnimationFrame;
  });

  it('fires onViewResize on initial mount for each visible active view with its pixel dimensions', () => {
    const onViewResize = vi.fn<
      (events: Readonly<Record<string, RedDokiaResizeEvent>>) => void
    >();
    const container = createSizedContainer(1000, 600);

    const engine = new RedDokia(container, {
      injectStyles: false,
      views: [
        { id: 'v1', title: 'View 1' },
        { id: 'v2', title: 'View 2' },
      ],
      layout: {
        type: 'row',
        children: [
          { id: 'g1', children: ['v1'] },
          { id: 'g2', children: ['v2'] },
        ],
      },
      onViewResize,
    });

    expect(onViewResize).toHaveBeenCalledTimes(1);
    const batch = onViewResize.mock.calls[0][0];
    expect(Object.keys(batch).sort()).toEqual(['v1', 'v2']);
    expect(batch.v1.groupId).toBe('g1');
    expect(batch.v1.width).toBeGreaterThan(0);
    expect(batch.v1.height).toBeGreaterThan(0);
    expect(batch.v2.groupId).toBe('g2');
    expect(batch.v2.width).toBeGreaterThan(0);
    expect(batch.v2.height).toBeGreaterThan(0);

    engine.destroy();
  });

  it('fires onViewResize only for views whose width or height actually changed after sash resize', () => {
    const onViewResize = vi.fn<
      (events: Readonly<Record<string, RedDokiaResizeEvent>>) => void
    >();
    const container = createSizedContainer(1200, 600);

    const engine = new RedDokia(container, {
      injectStyles: false,
      views: [
        { id: 'v1', title: 'Left' },
        { id: 'v2', title: 'Middle' },
        { id: 'v3', title: 'Right' },
      ],
      layout: {
        type: 'row',
        children: [
          { id: 'g1', size: 400, children: ['v1'] },
          { id: 'g2', size: 400, children: ['v2'] },
          { id: 'g3', size: 400, children: ['v3'] },
        ],
      },
      onViewResize,
    });

    onViewResize.mockClear();

    const rootEl = engine.rootElement as unknown as FakeElement;
    const sashes = rootEl.querySelectorAll('.rd-sash');
    expect(sashes.length).toBe(2);

    // Drag the first sash (between g1 and g2) by +80px
    sashes[0].dispatchEvent({ type: 'pointerdown', clientX: 400, clientY: 300 });
    fakeWin.dispatchEvent({ type: 'pointermove', clientX: 480, clientY: 300 });
    flushRaf();
    fakeWin.dispatchEvent({ type: 'pointerup' });

    expect(onViewResize).toHaveBeenCalled();
    const resizedIds = new Set<string>();
    for (const [batch] of onViewResize.mock.calls) {
      for (const vid of Object.keys(batch)) {
        resizedIds.add(vid);
      }
    }
    expect(resizedIds.has('v1')).toBe(true);
    expect(resizedIds.has('v2')).toBe(true);
    expect(resizedIds.has('v3')).toBe(false);

    engine.destroy();
  });

  it('does not fire onViewResize for inactive hidden tabs inside a multi-tab group', () => {
    const onViewResize = vi.fn<
      (events: Readonly<Record<string, RedDokiaResizeEvent>>) => void
    >();
    const container = createSizedContainer(1000, 600);

    const engine = new RedDokia(container, {
      injectStyles: false,
      views: [
        { id: 'v-active', title: 'Active Tab' },
        { id: 'v-hidden', title: 'Hidden Tab' },
      ],
      layout: {
        contents: {
          id: 'grp-main',
          children: ['v-active', 'v-hidden'],
          activeViewId: 'v-active',
        },
      },
      onViewResize,
    });

    expect(onViewResize).toHaveBeenCalledTimes(1);
    expect(Object.keys(onViewResize.mock.calls[0][0])).toEqual(['v-active']);

    onViewResize.mockClear();
    observerRecords[0].trigger(800, 500);

    expect(onViewResize).toHaveBeenCalledTimes(1);
    expect(Object.keys(onViewResize.mock.calls[0][0])).toEqual(['v-active']);

    engine.destroy();
  });

  it('removes .reddokia-root from container and disconnects observers when destroy() is called', () => {
    const container = createSizedContainer(1000, 600);
    const engine = new RedDokia(container, {
      injectStyles: false,
      views: [{ id: 'v1', title: 'View 1' }],
      layout: {
        contents: { id: 'grp-main', children: ['v1'] },
      },
    });

    const containerEl = container as unknown as FakeElement;
    expect(containerEl.querySelector('.reddokia-root')).not.toBeNull();
    expect(observerRecords).toHaveLength(1);
    expect(observerRecords[0].disconnect).not.toHaveBeenCalled();

    engine.destroy();

    expect(containerEl.querySelector('.reddokia-root')).toBeNull();
    expect(containerEl.children).toHaveLength(0);
    expect(observerRecords[0].disconnect).toHaveBeenCalledTimes(1);
  });

  it('invokes unmount cleanup on all mounted view components when destroy() is called', () => {
    const cleanupV1 = vi.fn();
    const unmountV2 = vi.fn();
    const container = createSizedContainer(1000, 600);

    const engine = new RedDokia(container, {
      injectStyles: false,
      views: [
        {
          id: 'v1',
          title: 'View 1',
          component: () => cleanupV1,
        },
        {
          id: 'v2',
          title: 'View 2',
          component: () => ({
            update: () => {},
            unmount: unmountV2,
          }),
        },
      ],
      layout: {
        type: 'row',
        children: [
          { id: 'g1', children: ['v1'] },
          { id: 'g2', children: ['v2'] },
        ],
      },
    });

    expect(cleanupV1).not.toHaveBeenCalled();
    expect(unmountV2).not.toHaveBeenCalled();

    engine.destroy();

    expect(cleanupV1).toHaveBeenCalledTimes(1);
    expect(unmountV2).toHaveBeenCalledTimes(1);
  });
});
