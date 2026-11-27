var e=`import { useState } from 'react';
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
          onClick={() => controller.toggleGroupLock('kiosk-preview')}
        >
          Toggle Right Lock
        </button>
      </div>
    </div>
  );
}
`;export{e as default};