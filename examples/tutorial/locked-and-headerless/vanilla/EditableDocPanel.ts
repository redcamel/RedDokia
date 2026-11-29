/**
 * [EN] Normal editable group used to test dragging a tab onto the locked preview group on the right.
 * [KO] 우측 잠금 프리뷰 그룹으로 탭 드래그·드롭 차단을 테스트하기 위한 일반 편집 그룹입니다.
 */
import type { RedDokiaViewMountHandler } from 'reddokia';

const EditableDocPanel: RedDokiaViewMountHandler = (container) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">Editable Group</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        This is a standard dockable group with its tab bar visible and drops enabled.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Try dragging this tab onto the right preview panel — drops are blocked while <code>locked: true</code> is active.
      </p>
    </div>
  `;
};

export default EditableDocPanel;
