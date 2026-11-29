import { afterEach, describe, expect, it } from 'vitest';
import {
  REDDOKIA_STYLE_ELEMENT_ID,
  ensureRedDokiaStyles
} from '../../../src/core/styles/ensureRedDokiaStyles';

interface MockNode {
  id: string;
  tagName: string;
  textContent: string;
  attributes: Record<string, string>;
  ownerDocument: unknown;
  isConnected: boolean;
  setAttribute(name: string, value: string): void;
}

function createMockDocument(options?: { hasExternalLink?: boolean }) {
  const children: MockNode[] = [];
  const doc: any = {
    head: {
      get children() {
        return children;
      },
      get firstChild() {
        return children.length > 0 ? children[0] : null;
      },
      appendChild(node: MockNode) {
        node.isConnected = true;
        children.push(node);
        return node;
      },
      insertBefore(node: MockNode, refNode: MockNode | null) {
        node.isConnected = true;
        const idx = refNode ? children.indexOf(refNode) : -1;
        if (idx >= 0) {
          children.splice(idx, 0, node);
        } else {
          children.push(node);
        }
        return node;
      }
    },
    createElement(tag: string): MockNode {
      const node: MockNode = {
        id: '',
        tagName: tag.toUpperCase(),
        textContent: '',
        attributes: {},
        ownerDocument: doc,
        isConnected: false,
        setAttribute(name: string, value: string) {
          this.attributes[name] = value;
          if (name === 'id') this.id = value;
        }
      };
      return node;
    },
    getElementById(id: string) {
      return children.find(c => c.id === id) ?? null;
    },
    querySelector(selector: string) {
      if (options?.hasExternalLink && selector.includes('reddokia')) {
        return { tagName: 'LINK' };
      }
      return (
        children.find(c => c.attributes['data-reddokia-styles'] !== undefined) ??
        null
      );
    }
  };
  return { doc: doc as Document, children };
}

describe('ensureRedDokiaStyles', () => {
  afterEach(() => {
    delete (
      globalThis as {
        __REDDOKIA_DISABLE_STYLE_INJECTION__?: boolean;
      }
    ).__REDDOKIA_DISABLE_STYLE_INJECTION__;
  });

  it('returns null safely in SSR / Node environment when document is undefined', () => {
    expect(ensureRedDokiaStyles()).toBeNull();
  });

  it('injects bundled .rd-* styles once and prepends before existing user styles', () => {
    const { doc, children } = createMockDocument();
    const userStyle = doc.createElement('style') as unknown as MockNode;
    userStyle.id = 'user-custom-overrides';
    doc.head.appendChild(userStyle as unknown as Node);

    const injected = ensureRedDokiaStyles(doc);
    expect(injected).not.toBeNull();
    expect(injected?.id).toBe(REDDOKIA_STYLE_ELEMENT_ID);
    expect(injected?.textContent).toContain('.reddokia-root');
    expect(injected?.textContent).toContain('.rd-group');
    expect(injected?.textContent).toContain('.rd-view-host');
    expect(injected?.textContent).toContain('user-select: text');
    expect(injected?.textContent).toContain('scrollbar-width: thin');
    expect(injected?.textContent).toContain('--rd-panel-bg');

    expect(children.length).toBe(2);
    expect(children[0].id).toBe(REDDOKIA_STYLE_ELEMENT_ID);
    expect(children[1].id).toBe('user-custom-overrides');

    const second = ensureRedDokiaStyles(doc);
    expect(second).toBe(injected);
    expect(children.length).toBe(2);
  });

  it('skips inline injection when external reddokia/style.css link is already loaded', () => {
    const { doc, children } = createMockDocument({ hasExternalLink: true });
    const res = ensureRedDokiaStyles(doc);
    expect(res).toBeNull();
    expect(children.length).toBe(0);
  });

  it('respects global __REDDOKIA_DISABLE_STYLE_INJECTION__ opt-out flag', () => {
    (
      globalThis as {
        __REDDOKIA_DISABLE_STYLE_INJECTION__?: boolean;
      }
    ).__REDDOKIA_DISABLE_STYLE_INJECTION__ = true;
    const { doc, children } = createMockDocument();
    expect(ensureRedDokiaStyles(doc)).toBeNull();
    expect(children.length).toBe(0);
  });

  it('applies CSP nonce attribute when options.nonce is provided', () => {
    const { doc, children } = createMockDocument();
    const injected = ensureRedDokiaStyles(doc, { nonce: 'csp-nonce-123' });
    expect(injected).not.toBeNull();
    expect(children[0].attributes['nonce']).toBe('csp-nonce-123');
  });

  it('skips injection when options.disabled is true (Strict CSP external stylesheet mode)', () => {
    const { doc, children } = createMockDocument();
    expect(ensureRedDokiaStyles(doc, { disabled: true })).toBeNull();
    expect(children.length).toBe(0);
  });
});
