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
    <div style={{ padding: 20 }}>
      <h3>
        {viewSchema?.title ?? viewId} (<code>{viewId}</code>)
      </h3>
      <pre>{JSON.stringify(params ?? {}, null, 2)}</pre>
    </div>
  );
}
