/**
 * [EN] Uses `locked: true` to block drops/closes and `showHeader: false` for chromeless canvas/preview panels.
 * [KO] `locked: true`로 탭 이동·닫기를 잠그고, `showHeader: false`로 탭 바 없는 순수 뷰포트를 구성합니다.
 */
import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export default function EditableDocPanel({
  controller,
}: RedDokiaViewRenderProps) {
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);

  const toggleHeader = () => {
    const shouldShowHeader = !isHeaderVisible;
    setIsHeaderVisible(shouldShowHeader);
    controller.setGroupOptions('kiosk-preview', { showHeader: shouldShowHeader });
  };

  return (
    <div style={{ padding: 20 }}>
      <h3>Editable Group</h3>
      <p>
        Try dragging this tab over the right preview panel — drops are blocked
        while <code>locked: true</code> is active.
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={toggleHeader}>
          Toggle Right Header ({isHeaderVisible ? 'SHOWN' : 'HIDDEN'})
        </button>
        <button
          type="button"
          onClick={() => controller.toggleLockGroup('kiosk-preview')}
        >
          Toggle Right Lock
        </button>
      </div>
    </div>
  );
}
