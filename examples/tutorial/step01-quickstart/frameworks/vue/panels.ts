/** Step 01 — Vue 3 Panel Components (`reddokia/vue`) */
import { defineComponent, h } from 'vue';
import type { RedDokiaViewRenderProps } from 'reddokia/vue';
import '../../../panelStyles.css';

const renderPropsKeys = [
  'viewId',
  'groupId',
  'width',
  'height',
  'controller'
];

export const WelcomePanel = defineComponent({
  name: 'WelcomePanel',
  props: renderPropsKeys,
  setup(props: RedDokiaViewRenderProps) {
    return () =>
      h('div', { class: 'rd-panel-root rd-panel-root--between' }, [
        h('div', { class: 'rd-panel-col' }, [
          h('div', [
            h(
              'span',
              { class: 'rd-panel-badge rd-panel-badge--accent' },
              'STEP 01 · QUICKSTART'
            )
          ]),
          h('h3', { class: 'rd-panel-title' }, 'Declarative 2-Pane Workbench'),
          h(
            'p',
            { class: 'rd-panel-body' },
            'Drag the center sash to resize at 120fps, or drag tabs between groups to re-dock.'
          )
        ]),
        h('div', { class: 'rd-panel-row-between' }, [
          h(
            'code',
            { class: 'rd-panel-code-readout' },
            `${Math.round(props.width)} × ${Math.round(props.height)}px`
          ),
          h(
            'button',
            {
              type: 'button',
              class: 'rd-panel-btn',
              onClick: () => props.controller.equalizeSplit('qs-root')
            },
            'Equalize 50:50'
          )
        ])
      ]);
  }
});

export const LiveBoundsPanel = defineComponent({
  name: 'LiveBoundsPanel',
  props: renderPropsKeys,
  setup(props: RedDokiaViewRenderProps) {
    return () =>
      h('div', { class: 'rd-panel-root rd-panel-root--between' }, [
        h('div', { class: 'rd-panel-col' }, [
          h('div', [
            h(
              'span',
              { class: 'rd-panel-badge rd-panel-badge--accent' },
              'LIVE GEOMETRY'
            )
          ]),
          h('div', { class: 'rd-panel-card' }, [
            h('div', { class: 'rd-panel-viewport-label' }, 'Viewport Bounds'),
            h(
              'div',
              { class: 'rd-panel-hero' },
              `${Math.round(props.width)} × ${Math.round(props.height)}px`
            ),
            h(
              'div',
              { class: 'rd-panel-mono-meta rd-panel-mono-meta--offset' },
              `view: ${props.viewId} · group: ${props.groupId ?? 'floating'}`
            )
          ])
        ]),
        h('div', [
          h(
            'button',
            {
              type: 'button',
              class: 'rd-panel-btn',
              onClick: () => props.controller.resetLayout()
            },
            'Reset Layout'
          )
        ])
      ]);
  }
});
