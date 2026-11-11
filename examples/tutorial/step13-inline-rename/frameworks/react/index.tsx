import { useState } from 'react';
import { RedDokia } from 'reddokia/react';
import { step13LayoutSchema } from '../../layoutSchema';
import { step13ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Inline Tab Rename (`F2` / Double-Click) workspace in React.
 * [KO] React 환경에서 인라인 탭 이름 변경(`F2` / 더블 클릭) 워크스페이스를 렌더링합니다.
 */
export function Step13InlineRenameExample() {
  const [lastRenamed, setLastRenamed] = useState<string>(
    'None yet — double-click a shader tab or press F2'
  );

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '6px 16px', fontFamily: 'var(--rd-font-mono)', fontSize: 13 }}>
        onRenameView payload: <strong>{lastRenamed}</strong>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia
          views={step13ViewsSchema}
          defaultLayout={step13LayoutSchema}
          showTopBar={false}
          showStatusBar={false}
          showEdgeBars={false}
          // [EN] Fired whenever a user or controller renames a tab
          // [KO] 사용자 또는 컨트롤러가 탭 이름을 변경할 때 호출되는 이벤트 콜백
          onRenameView={(viewId, newTitle) => {
            setLastRenamed(`${viewId} -> ${newTitle}`);
          }}
        />
      </div>
    </div>
  );
}

export default Step13InlineRenameExample;
