import { describe, expect, it } from 'vitest';
import { RedDokiaStore } from '../../../src/core/RedDokiaStore';

describe('Global & per-view groupActions (SPEC 196)', () => {
  it('resolves global groupActions by default and overrides with viewSchema.groupActions when defined', () => {
    const globalActions = () => {};
    const perViewActions = () => {};

    const store = new RedDokiaStore({
      views: [
        { id: 'global-tab', title: 'Global Tab' },
        {
          id: 'custom-tab',
          title: 'Custom Tab',
          groupActions: perViewActions,
        },
      ],
      layout: {
        contents: ['global-tab', 'custom-tab'],
      },
      groupActions: globalActions,
    });

    expect(store.resolveGroupActions('global-tab')).toBe(globalActions);
    expect(store.resolveGroupActions('custom-tab')).toBe(perViewActions);
    expect(store.resolveGroupActions(null)).toBe(globalActions);
  });

  it('inherits viewSchema.groupActions onto dynamic tabs spawned via templateId even without global groupActions', () => {
    const templateActions = () => {};

    const store = new RedDokiaStore({
      views: [
        { id: 'plain-tab', title: 'Plain Tab' },
        {
          id: 'doc-template',
          title: 'Doc Template',
          groupActions: templateActions,
        },
      ],
      layout: {
        contents: ['plain-tab'],
      },
    });

    expect(store.resolveGroupActions('plain-tab')).toBeUndefined();

    store.controller.openView('doc-1', {
      templateId: 'doc-template',
      title: 'Notes.md',
    });

    expect(store.resolveGroupActions('doc-1')).toBe(templateActions);
    expect(store.resolveGroupActions('plain-tab')).toBeUndefined();
  });

  it('updates resolved groupActions when registerView or setOptions changes', () => {
    const globalV1 = () => {};
    const globalV2 = () => {};
    const dynamicActions = () => {};

    const store = new RedDokiaStore({
      views: [{ id: 'main', title: 'Main' }],
      layout: { contents: ['main'] },
      groupActions: globalV1,
    });

    expect(store.resolveGroupActions('main')).toBe(globalV1);

    store.updateOptions({ groupActions: globalV2 });
    expect(store.resolveGroupActions('main')).toBe(globalV2);

    store.controller.registerView({
      id: 'runtime-panel',
      title: 'Runtime Panel',
      groupActions: dynamicActions,
    });
    expect(store.resolveGroupActions('runtime-panel')).toBe(dynamicActions);
  });
});
