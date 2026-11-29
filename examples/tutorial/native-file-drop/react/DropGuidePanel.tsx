import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Sidebar guide summarizing `onExternalNativeDrop` for OS local files and active dropped tab count.
 * [KO] OS 로컬 파일 드롭(`onExternalNativeDrop`) 안내와 열린 파일 탭 수를 표시하는 사이드바 패널입니다.
 */
export default function DropGuidePanel({ layoutState }: RedDokiaViewRenderProps) {
  const runtimeCount = Object.keys(layoutState.runtimeViews ?? {}).length;

  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>OS File Drop</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        <code>onExternalNativeDrop</code> converts dropped OS files into
        dynamic tabs using <code>templateId: &apos;dropped-file&apos;</code> and{' '}
        <code>params.file</code>. Opened files: <strong>{runtimeCount}</strong>.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Try dropping local images or text files from Finder / Explorer onto any
        group or edge to preview them live.
      </p>
    </div>
  );
}
