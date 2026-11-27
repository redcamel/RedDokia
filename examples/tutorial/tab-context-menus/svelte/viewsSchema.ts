import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import ServiceTabPanel from './ServiceTabPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'api-gateway',
    title: 'Global Menu',
    icon: RedDokiaIcons.Activity,
    params: {
      menuPattern: 'Global getTabContextMenuItems (append)',
      baseTitle: 'Global Menu',
      baseIcon: RedDokiaIcons.Activity,
      lastAction: 'Right-click this tab to see Global (append) menu',
    },
    component: ServiceTabPanel,
  },
  {
    id: 'auth-worker',
    title: 'Per-View Menu',
    icon: RedDokiaIcons.Shield,
    contextMenuMode: 'replace',
    contextMenuItems: ({ viewId, viewSpec, controller }) => {
      const isHighlighted = viewSpec?.icon === RedDokiaIcons.Sparkles;
      return [
        {
          id: 'rotate-token',
          label: 'Rotate Auth Token',
          icon: RedDokiaIcons.Shield,
          action: () =>
            controller.updateView(viewId, {
              params: {
                ...viewSpec?.params,
                lastAction: 'Rotated Auth Token (per-view replace menu)',
              },
            }),
        },
        {
          id: 'highlight-auth-icon',
          label: isHighlighted ? 'Restore Shield Icon' : 'Highlight Tab Icon',
          icon: RedDokiaIcons.Sparkles,
          action: () =>
            controller.updateView(viewId, {
              icon: isHighlighted ? RedDokiaIcons.Shield : RedDokiaIcons.Sparkles,
              params: {
                ...viewSpec?.params,
                lastAction: isHighlighted
                  ? 'Restored default Shield icon'
                  : 'Highlighted icon (Sparkles)',
              },
            }),
        },
        {
          id: 'reset-auth',
          label: 'Reset Icon',
          icon: RedDokiaIcons.RotateCcw,
          dividerBefore: true,
          disabled: !isHighlighted,
          action: () =>
            controller.updateView(viewId, {
              icon: RedDokiaIcons.Shield,
              params: {
                ...viewSpec?.params,
                lastAction: 'Reset Per-View Menu icon',
              },
            }),
        },
      ];
    },
    params: {
      menuPattern: "Per-View contextMenuItems + contextMenuMode: 'replace'",
      baseTitle: 'Per-View Menu',
      baseIcon: RedDokiaIcons.Shield,
      lastAction: 'Right-click this tab to see Custom-Only (replace) menu',
    },
    component: ServiceTabPanel,
  },
];
