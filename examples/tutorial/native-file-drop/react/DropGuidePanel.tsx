import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Sidebar guide summarizing `onExternalNativeDrop` for OS local files and active dropped tab count.
 * [KO] OS 로컬 파일 드롭(`onExternalNativeDrop`) 안내와 열린 파일 탭 수를 표시하는 사이드바 패널입니다.
 */
export default function DropGuidePanel({ layoutState }: RedDokiaViewRenderProps) {
  const runtimeCount = Object.keys(layoutState.runtimeViews ?? {}).length;

  return (
    <div style={{ padding: 20 }}>
      <h3>OS File Drop</h3>
      <p>
        Drop any local file from Finder / Explorer into any docking zone. Images
        and text files render a live preview automatically.
      </p>
      <p>
        Opened files: <strong>{runtimeCount}</strong>
      </p>
    </div>
  );
}
