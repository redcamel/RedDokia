import type { RedDokiaViewMountHandler } from 'reddokia';

const TOKEN_ITEMS = [
  { name: '--rd-editor-bg', label: 'Editor Background', isColor: true },
  { name: '--rd-panel-bg', label: 'Panel Background', isColor: true },
  { name: '--rd-accent', label: 'Primary Accent', isColor: true },
  { name: '--rd-border', label: 'Border Stroke', isColor: true },
  { name: '--rd-island-radius', label: 'Island Radius', isColor: false },
];

/**
 * [EN] Vanilla TypeScript view mount handler for Token Preview (`TokenPreviewPanel`).
 * [KO] CSS 디자인 토큰 프리뷰(`TokenPreviewPanel`)의 Vanilla TypeScript 뷰 마운트 핸들러입니다.
 */
export const TokenPreviewPanel: RedDokiaViewMountHandler = (container, ctx) => {
  const rowsHtml = TOKEN_ITEMS.map((token) => {
    const swatchHtml = token.isColor
      ? `<span style="width: 24px; height: 24px; border-radius: 6px; background: var(${token.name}); border: 1px solid var(--rd-border); flex-shrink: 0"></span>`
      : `<span style="padding: 3px 8px; border-radius: var(--rd-island-radius); border: 1.5px solid var(--rd-accent); font-size: 10.5px; color: var(--rd-accent); font-weight: 600">radius</span>`;

    return `
      <div style="display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border-radius: var(--rd-island-radius, 8px); background: var(--rd-editor-bg); border: 1px solid var(--rd-border)">
        <div>
          <div style="font-weight: 600">${token.label}</div>
          <code style="font-size: 11px; color: var(--rd-text-muted)">${token.name}</code>
        </div>
        ${swatchHtml}
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div style="padding: 14px; display: flex; flex-direction: column; gap: 10px; font-size: 12px; color: var(--rd-text-main)">
      <div style="display: flex; justify-content: space-between; align-items: center">
        <span style="font-weight: 700; font-size: 13px">Token Preview</span>
        <span data-theme-badge style="padding: 2px 8px; border-radius: 999px; background: color-mix(in srgb, var(--rd-accent) 16%, transparent); color: var(--rd-accent); font-size: 11px; font-weight: 600"></span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 8px">
        ${rowsHtml}
      </div>
    </div>
  `;

  const badgeEl = container.querySelector('[data-theme-badge]')!;
  badgeEl.textContent = ctx.layoutState.themeId;

  return {
    update: (nextCtx) => {
      badgeEl.textContent = nextCtx.layoutState.themeId;
    },
    unmount: () => {
      container.innerHTML = '';
    },
  };
};

export default TokenPreviewPanel;
