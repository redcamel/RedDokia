import { describe, expect, it, vi } from 'vitest';
import { RedDokiaStore } from '../../../src/core/RedDokiaStore';
import themesCss from '../../../src/core/themes/themes.css?raw';
import gridCss from '../../../src/core/styles/rd-grid.css?raw';

const BASE_VIEWS = [
  { id: 'editor', title: 'Editor' },
  { id: 'inspector', title: 'Inspector' },
];

const BASE_LAYOUT = {
  contents: ['editor'],
  rightEdgeBar: ['inspector'],
};

describe('panelShape preset (rounded | sharp)', () => {
  it('defaults to "rounded" when panelShape is omitted', () => {
    const store = new RedDokiaStore({
      views: BASE_VIEWS,
      layout: BASE_LAYOUT,
    });

    expect(store.getActivePanelShape()).toBe('rounded');
    expect(store.controller.getPanelShape()).toBe('rounded');
  });

  it('respects initial panelShape: "sharp" prop', () => {
    const store = new RedDokiaStore({
      views: BASE_VIEWS,
      layout: BASE_LAYOUT,
      panelShape: 'sharp',
    });

    expect(store.getActivePanelShape()).toBe('sharp');
    expect(store.controller.getPanelShape()).toBe('sharp');
  });

  it('switches panel shape via controller.setPanelShape() and notifies only on change', () => {
    const store = new RedDokiaStore({
      views: BASE_VIEWS,
      layout: BASE_LAYOUT,
    });

    const listener = vi.fn();
    store.subscribe(listener);

    // No-op when setting the already-active value
    store.controller.setPanelShape('rounded');
    expect(listener).toHaveBeenCalledTimes(0);

    store.controller.setPanelShape('sharp');
    expect(store.controller.getPanelShape()).toBe('sharp');
    expect(listener).toHaveBeenCalledTimes(1);

    // No-op again
    store.controller.setPanelShape('sharp');
    expect(listener).toHaveBeenCalledTimes(1);

    store.controller.setPanelShape('rounded');
    expect(store.controller.getPanelShape()).toBe('rounded');
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it('syncs reactive prop changes through updateOptions() and clears imperative override', () => {
    const store = new RedDokiaStore({
      views: BASE_VIEWS,
      layout: BASE_LAYOUT,
      panelShape: 'rounded',
    });

    const listener = vi.fn();
    store.subscribe(listener);

    store.controller.setPanelShape('sharp');
    expect(store.controller.getPanelShape()).toBe('sharp');
    expect(listener).toHaveBeenCalledTimes(1);

    // Same prop value as before does not clobber runtime override
    store.updateOptions({
      views: BASE_VIEWS,
      layout: BASE_LAYOUT,
      panelShape: 'rounded',
    });
    expect(store.controller.getPanelShape()).toBe('sharp');
    expect(listener).toHaveBeenCalledTimes(1);

    // Changing prop to 'sharp' clears override and notifies
    store.updateOptions({
      views: BASE_VIEWS,
      layout: BASE_LAYOUT,
      panelShape: 'sharp',
    });
    expect(store.controller.getPanelShape()).toBe('sharp');
    expect(listener).toHaveBeenCalledTimes(2);

    // Changing prop back to 'rounded' updates active shape
    store.updateOptions({
      views: BASE_VIEWS,
      layout: BASE_LAYOUT,
      panelShape: 'rounded',
    });
    expect(store.controller.getPanelShape()).toBe('rounded');
    expect(listener).toHaveBeenCalledTimes(3);
  });

  it('ships sharp preset CSS rules in themes.css and rd-grid.css', () => {
    expect(themesCss).toContain('.reddokia-root[data-reddokia-panel-shape="sharp"]');
    expect(themesCss).toContain('--rd-island-radius: 0px;');
    expect(themesCss).toContain('--rd-shadow-group: none;');

    expect(gridCss).toContain('.reddokia-root[data-reddokia-panel-shape="sharp"] .rd-group');
    expect(gridCss).toContain('.reddokia-root[data-reddokia-panel-shape="sharp"] .rd-group-header');
    expect(gridCss).toContain('.reddokia-root[data-reddokia-panel-shape="sharp"] .rd-floating-window');
    expect(gridCss).toContain('.reddokia-root[data-reddokia-panel-shape="sharp"] .rd-tab');
  });
});
