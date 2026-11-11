import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

function getBadgeCount(p: RedDokiaViewRenderProps): number {
  return typeof p.viewSpec?.badge === 'number'
    ? p.viewSpec.badge
    : Number(p.viewSpec?.badge || 0);
}

/**
 * [EN] Pure DOM panel mount handler for the badge-counter diagnostics panel ('dirty-problems').
 * [KO] 탭 알림 배지 카운터를 실시간으로 갱신하는 진단 패널('dirty-problems')용 순수 DOM 마운트 핸들러입니다.
 */
const DiagnosticsBadgePanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title" data-count-title></div>
      <div class="rd-panel-body">
        Update tab notification badges dynamically via controller.updateView('dirty-problems', { badge }).
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-inc1>+1 Diagnostic</button>
        <button type="button" class="rd-panel-btn" data-inc5>+5 Warnings</button>
        <button type="button" class="rd-panel-btn" data-clear>Clear Badge</button>
      </div>
    </div>
  `;

  const countTitleEl = container.querySelector('[data-count-title]')!;

  container.querySelector('[data-inc1]')!.addEventListener('click', () => {
    const count = getBadgeCount(currentProps);
    currentProps.controller.updateView('dirty-problems', { badge: count + 1 });
  });

  container.querySelector('[data-inc5]')!.addEventListener('click', () => {
    const count = getBadgeCount(currentProps);
    currentProps.controller.updateView('dirty-problems', { badge: count + 5 });
  });

  container.querySelector('[data-clear]')!.addEventListener('click', () => {
    currentProps.controller.updateView('dirty-problems', { badge: '' });
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    countTitleEl.textContent = `Live Tab Badge Count: ${getBadgeCount(p)}`;
  };

  syncDOM(initialProps);

  return {
    update: nextProps => {
      syncDOM(nextProps);
    },
  };
};

export default DiagnosticsBadgePanel;
