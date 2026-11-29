/**
 * [EN] Sidebar guide summarizing `onExternalNativeDrop` for OS local files and active dropped tab count.
 * [KO] OS 로컬 파일 드롭(`onExternalNativeDrop`) 안내와 열린 파일 탭 수를 표시하는 사이드바 패널입니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const DropGuidePanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 style="margin: 0 0 8px">OS File Drop</h3>
      <p style="margin: 0 0 10px; opacity: 0.85">
        <code>onExternalNativeDrop</code> converts dropped OS files into dynamic tabs using <code>templateId: 'dropped-file'</code> and <code>params.file</code>. Opened files: <strong data-count>0</strong>.
      </p>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Try dropping local images or text files from Finder / Explorer onto any group or edge to preview them live.
      </p>
    </div>
  `;

  const countEl = container.querySelector<HTMLElement>('[data-count]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    countEl.textContent = String(
      Object.keys(props.layoutState.runtimeViews ?? {}).length
    );
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default DropGuidePanel;
