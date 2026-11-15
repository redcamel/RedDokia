import type { RedDokiaViewMountHandler } from 'reddokia';

/**
 * [EN] Center workspace that absorbs window resize deltas above `minSize: 260`.
 * [KO] `minSize: 260` 이상에서 창 크기 변화를 탄력적으로 흡수하는 중앙 영역입니다.
 */
const ElasticCenterPanel: RedDokiaViewMountHandler = (
  container,
  { width, controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Elastic Center (<span data-width>${Math.round(width)}</span>px)</h3>
      <ul>
        <li><code>minSize: 260</code> — Minimum width floor</li>
        <li>Absorbs window resize changes while the <code>fixed: true</code> left sidebar stays locked</li>
      </ul>
      <button type="button" data-reset>Reset Layout</button>
    </div>
  `;
  const widthEl = container.querySelector('[data-width]')!;
  container.querySelector('[data-reset]')!.addEventListener('click', () => {
    controller.resetLayout();
  });
  return {
    update: ({ width: w }) => {
      widthEl.textContent = String(Math.round(w));
    },
  };
};

export default ElasticCenterPanel;
