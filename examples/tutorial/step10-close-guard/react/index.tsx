import { useState } from 'react';
import { RedDokia, type RedDokiaViewSchema } from 'reddokia/react';
import { step10LayoutSchema } from '../layoutSchema';
import { step10ViewsSchema } from './viewsSchema';

interface PendingCloseRequest {
  viewId: string;
  title: string;
  resolve: (allow: boolean) => void;
}

/**
 * [EN] Mounts the Async Close Guard (`onBeforeCloseView`) workspace with a custom confirmation modal in React.
 * [KO] React 환경에서 커스텀 비동기 확인 모달이 연결된 탭 닫기 보호(`onBeforeCloseView`) 워크스페이스를 렌더링합니다.
 */
export function Step10CloseGuardExample() {
  const [pending, setPending] = useState<PendingCloseRequest | null>(null);

  // [EN] Return a Promise<boolean> that resolves when the user clicks Cancel or Discard & Close
  // [KO] 사용자가 모달에서 취소 또는 닫기 승인을 클릭할 때 resolve되는 Promise<boolean> 반환
  const handleBeforeCloseView = async (
    viewId: string,
    viewSpec?: RedDokiaViewSchema
  ) => {
    if (!viewSpec?.dirty) return true;
    return new Promise<boolean>((resolve) => {
      setPending({
        viewId,
        title: viewSpec.title || viewId,
        resolve,
      });
    });
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', display: 'flex' }}>
      <RedDokia
        views={step10ViewsSchema}
        layout={step10LayoutSchema}
        onBeforeCloseView={handleBeforeCloseView}
      />

      {pending && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 999,
            background: 'var(--rd-backdrop-bg, rgba(10, 14, 24, 0.58))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              maxWidth: 400,
              padding: 20,
              borderRadius: 10,
              background: 'var(--rd-panel-bg)',
              border: '1px solid var(--rd-border)',
              color: 'var(--rd-text-main)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <strong>Unsaved Changes in &ldquo;{pending.title}&rdquo;</strong>
            <p style={{ margin: 0, color: 'var(--rd-text-muted)', fontSize: 14 }}>
              This tab has unsaved edits (<code>dirty: true</code>). Discard changes and close?
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="button"
                className="rd-panel-btn"
                onClick={() => {
                  pending.resolve(false);
                  setPending(null);
                }}
              >
                Cancel (Keep Open)
              </button>
              <button
                type="button"
                className="rd-panel-btn rd-panel-btn--primary"
                onClick={() => {
                  pending.resolve(true);
                  setPending(null);
                }}
              >
                Discard &amp; Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Step10CloseGuardExample;
