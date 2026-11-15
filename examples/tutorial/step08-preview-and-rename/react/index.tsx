import { useState } from 'react';
import { RedDokia } from 'reddokia/react';
import { step08LayoutSchema } from '../layoutSchema';
import { step08ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Italic Preview Tab (`preview: true`) & Inline Tab Rename (`renamable: true`, `F2`) workspace in React.
 * [KO] React 환경에서 이탤릭 프리뷰 탭(`preview: true`) 승격 및 인라인 탭 이름 변경(`renamable: true`, `F2`) 워크스페이스를 렌더링합니다.
 */
export function Step08PreviewAndRenameExample() {
  const [lastRenamed, setLastRenamed] = useState<string>(
    'Press F2 on a focused tab or click Rename below'
  );

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '6px 16px', fontFamily: 'var(--rd-font-mono)', fontSize: 13 }}>
        onRenameView: <strong>{lastRenamed}</strong>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          views={step08ViewsSchema}
          layout={step08LayoutSchema}
          // [EN] Fired whenever a user (F2 / double-click) or controller renames a tab
          // [KO] 사용자(F2 / 더블 클릭) 또는 컨트롤러가 탭 이름을 변경할 때 호출되는 이벤트 콜백
          onRenameView={(viewId, newTitle) => {
            setLastRenamed(`${viewId} -> ${newTitle}`);
          }}
        />
      </div>
    </div>
  );
}

export default Step08PreviewAndRenameExample;
