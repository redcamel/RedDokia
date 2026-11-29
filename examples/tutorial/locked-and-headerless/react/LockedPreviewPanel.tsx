import type { RedDokiaViewRenderProps } from 'reddokia/react';

/**
 * [EN] Tracks and toggles live `showHeader` and `locked` flags of its host group via `geometry` and `controller`.
 * [KO] `geometry`와 `controller`를 통해 현재 그룹의 `showHeader`·`locked` 상태를 실시간 표시하고 토글합니다.
 */
export default function LockedPreviewPanel({
  groupId,
  geometry,
  controller,
}: RedDokiaViewRenderProps) {
  const targetGroupId = groupId ?? 'kiosk-preview';
  const groupNode = geometry.groupRects[targetGroupId]?.node;
  const showHeader = groupNode?.showHeader !== false;
  const locked = Boolean(groupNode?.locked);

  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Locked &amp; Headerless Preview</h3>
      <p style={{ margin: '0 0 12px', opacity: 0.85 }}>
        This group starts with <code>showHeader: false</code> and{' '}
        <code>locked: true</code> (live:{' '}
        <code>showHeader: {String(showHeader)}</code> ·{' '}
        <code>locked: {String(locked)}</code>). It hides the tab bar and blocks
        incoming drops or accidental closes.
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        <button
          type="button"
          onClick={() =>
            controller.setGroupOptions(targetGroupId, {
              showHeader: !showHeader,
            })
          }
        >
          {showHeader ? 'Hide Header' : 'Show Header'}
        </button>
        <button
          type="button"
          onClick={() => controller.toggleLockGroup(targetGroupId)}
        >
          {locked ? 'Unlock Group' : 'Lock Group'}
        </button>
      </div>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Unlock the group, then drag the left tab here to see drops re-enabled.
      </p>
    </div>
  );
}
