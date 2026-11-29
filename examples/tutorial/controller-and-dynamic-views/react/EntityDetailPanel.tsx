import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Parameterized entity detail panel reading `params.entityName` and `params.hp` injected via `openView()`.
 * [KO] `openView()` 호출 시 주입된 `params.entityName`과 `params.hp`를 읽어 표시하는 엔티티 상세 패널입니다.
 */
export default function EntityDetailPanel({
  viewId,
  viewSchema,
  params,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>{viewSchema?.title ?? viewId}</h3>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
        Spawned from a reusable view template via{' '}
        <code>controller.openView(id, &#123; templateId, params &#125;)</code>.
        The injected <code>params</code> payload is rendered below.
      </p>
      <pre
        style={{
          margin: '0 0 12px',
          padding: '10px 12px',
          borderRadius: 6,
          border: '1px solid var(--rd-border)',
          background: 'var(--rd-group-header-bg)',
          color: 'var(--rd-text-main)',
          fontSize: 13,
          lineHeight: 1.5,
          overflow: 'auto',
        }}
      >
        {JSON.stringify(params ?? {}, null, 2)}
      </pre>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Try clicking the toolbar buttons above to spawn more parameterized
        entity tabs or focus an existing one.
      </p>
    </div>
  );
}
