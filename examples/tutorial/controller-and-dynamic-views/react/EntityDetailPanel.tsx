import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Parameterized entity detail panel reading `params.entityName` and `params.hp` injected via `openView()`.
 * [KO] `openView()` 호출 시 주입된 `params.entityName`과 `params.hp`를 읽어 표시하는 엔티티 상세 패널입니다.
 */
export default function EntityDetailPanel({
  viewId,
  viewSchema,
  params,
  controller,
}: RedDokiaViewRenderProps) {
  const entityName = String(params?.entityName ?? 'UnknownEntity');
  const hp = Number(params?.hp ?? 100);

  return (
    <div style={{ padding: 20 }}>
      <h3>
        {viewSchema?.title ?? viewId} (<code>{viewId}</code>)
      </h3>
      <ul>
        <li>
          <code>params.entityName</code>: <strong>{entityName}</strong>
        </li>
        <li>
          <code>params.hp</code>: <strong>{hp}</strong>
        </li>
      </ul>
      <pre>{JSON.stringify(params ?? {}, null, 2)}</pre>
      <button
        type="button"
        onClick={() => controller.setViewDirty(viewId, !viewSchema?.dirty)}
      >
        Dirty: {viewSchema?.dirty ? 'ON' : 'OFF'}
      </button>
    </div>
  );
}
