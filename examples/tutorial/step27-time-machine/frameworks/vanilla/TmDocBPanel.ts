import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Secondary Doc ('tm-doc-b').
 * [KO] 보조 문서 패널('tm-doc-b')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const TmDocBPanel: RedDokiaViewMountHandler = (container, { groupId }) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Secondary Doc</strong>
      <div class="rd-panel-mono-card" data-group>Hosted in group: ${groupId ?? ''}</div>
    </div>
  `;

  const groupEl = container.querySelector('[data-group]')!;

  return {
    update: ({ groupId: nextGroupId }) => {
      groupEl.textContent = `Hosted in group: ${nextGroupId ?? ''}`;
    },
  };
};

export default TmDocBPanel;
