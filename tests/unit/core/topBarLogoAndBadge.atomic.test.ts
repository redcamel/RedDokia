import { afterEach, describe, expect, it } from 'vitest';
import { RedDokiaStore } from '../../../src/core/RedDokiaStore';
import { TopBarDom } from '../../../src/core/dom/TopBarDom';
import type { RedDokiaTopBarSchema } from '../../../src/core/types';

interface FakeNode {
  tagName: string;
  className: string;
  textContent: string;
  title: string;
  attributes: Record<string, string>;
  children: FakeNode[];
  firstChild: FakeNode | null;
  innerHTML: string;
  appendChild: (child: FakeNode) => FakeNode;
  insertBefore: (child: FakeNode, ref: FakeNode | null) => FakeNode;
  setAttribute: (k: string, v: string) => void;
  getAttribute: (k: string) => string | null;
  remove: () => void;
}

function createFakeElement(tag: string): FakeNode {
  const node: FakeNode = {
    tagName: tag.toUpperCase(),
    className: '',
    textContent: '',
    title: '',
    attributes: {},
    children: [],
    get firstChild() {
      return this.children[0] ?? null;
    },
    get innerHTML() {
      return '';
    },
    set innerHTML(_v: string) {
      this.children.length = 0;
    },
    appendChild(child: FakeNode) {
      this.children.push(child);
      return child;
    },
    insertBefore(child: FakeNode, ref: FakeNode | null) {
      const idx = ref ? this.children.indexOf(ref) : -1;
      if (idx === -1) this.children.push(child);
      else this.children.splice(idx, 0, child);
      return child;
    },
    setAttribute(k: string, v: string) {
      this.attributes[k] = v;
    },
    getAttribute(k: string) {
      return this.attributes[k] ?? null;
    },
    remove() {},
  };
  return node;
}

function findByClass(root: FakeNode, cls: string): FakeNode | null {
  if (root.className.split(/\s+/).includes(cls)) return root;
  for (let i = 0; i < root.children.length; i++) {
    const found = findByClass(root.children[i], cls);
    if (found) return found;
  }
  return null;
}

describe('TopBar auto-sizing logoText & badge', () => {
  const origDocument = (globalThis as any).document;

  afterEach(() => {
    if (origDocument === undefined) {
      delete (globalThis as any).document;
    } else {
      (globalThis as any).document = origDocument;
    }
  });

  function renderTopBar(topBar: RedDokiaTopBarSchema): FakeNode {
    (globalThis as any).document = {
      createElement: (tag: string) => createFakeElement(tag),
    };
    const rootEl = createFakeElement('div');
    const store = new RedDokiaStore({
      views: [{ id: 'main', title: 'Main' }],
      layout: {
        topBar,
        contents: ['main'],
      },
    });
    const dom = new TopBarDom(store, rootEl as unknown as HTMLDivElement);
    dom.sync(false, false);
    return rootEl;
  }

  it('renders short and long logoText directly inside auto-sizing .rd-topbar__logo', () => {
    const shortRoot = renderTopBar({
      logoText: 'RD',
      title: 'Editor',
    });
    const shortLogo = findByClass(shortRoot, 'rd-topbar__logo');
    expect(shortLogo).not.toBeNull();
    expect(shortLogo?.textContent).toBe('RD');

    const longRoot = renderTopBar({
      logoText: 'REDGPU',
      title: '3D Studio',
    });
    const longLogo = findByClass(longRoot, 'rd-topbar__logo');
    expect(longLogo).not.toBeNull();
    expect(longLogo?.textContent).toBe('REDGPU');
  });

  it('renders optional topBar.badge next to title and omits it when not provided', () => {
    const withBadge = renderTopBar({
      logoText: 'RD',
      title: 'Editor',
      badge: 'v0.0.8',
    });
    const badgeEl = findByClass(withBadge, 'rd-topbar__badge');
    expect(badgeEl).not.toBeNull();
    expect(badgeEl?.textContent).toBe('v0.0.8');

    const withoutBadge = renderTopBar({
      logoText: 'RD',
      title: 'Editor',
    });
    expect(findByClass(withoutBadge, 'rd-topbar__badge')).toBeNull();
  });
});
