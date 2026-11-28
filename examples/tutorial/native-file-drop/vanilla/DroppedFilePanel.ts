/**
 * [EN] Displays dropped OS file metadata and renders a live image or text preview when a `File` object is present in `params`.
 * [KO] `params.file`로 전달된 실제 OS 로컬 파일의 메타데이터와 이미지·텍스트 미리보기를 표시합니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const TEXT_EXT_RE = /\.(txt|md|json|ts|tsx|js|jsx|css|html|xml|svg|csv|yml|yaml|log)$/i;

const DroppedFilePanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-title></h3>
      <p data-empty style="display: none">
        Drag and drop any local file (image, text, JSON, Markdown, etc.) from your OS file explorer onto any docking zone.
      </p>
      <p data-meta style="display: none; font-size: 13px; opacity: 0.8"></p>
      <img
        data-img
        alt=""
        style="display: none; max-width: 100%; max-height: 360px; border-radius: 6px; border: 1px solid var(--rd-border); object-fit: contain"
      />
      <pre
        data-text
        style="display: none; max-height: 360px; overflow: auto; white-space: pre-wrap; word-break: break-word"
      ></pre>
      <p data-binary style="display: none"></p>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const emptyEl = container.querySelector<HTMLElement>('[data-empty]')!;
  const metaEl = container.querySelector<HTMLElement>('[data-meta]')!;
  const imgEl = container.querySelector<HTMLImageElement>('[data-img]')!;
  const textEl = container.querySelector<HTMLElement>('[data-text]')!;
  const binaryEl = container.querySelector<HTMLElement>('[data-binary]')!;

  let activeFile: File | null = null;
  let activeObjectUrl: string | null = null;
  let readVersion = 0;

  const revokeUrl = () => {
    if (activeObjectUrl) {
      URL.revokeObjectURL(activeObjectUrl);
      activeObjectUrl = null;
    }
  };

  const syncDom = (props: RedDokiaViewRenderProps) => {
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    const nextFile = props.params?.file instanceof File ? props.params.file : null;
    if (nextFile === activeFile && activeFile !== null) return;
    activeFile = nextFile;
    readVersion++;
    revokeUrl();

    imgEl.style.display = 'none';
    textEl.style.display = 'none';
    binaryEl.style.display = 'none';

    if (!nextFile) {
      emptyEl.style.display = '';
      metaEl.style.display = 'none';
      return;
    }

    emptyEl.style.display = 'none';
    metaEl.style.display = '';
    metaEl.textContent = `${String(props.params?.mimeType ?? '')} · ${String(props.params?.sizeKb ?? 1)} KB`;

    if (nextFile.type.startsWith('image/')) {
      activeObjectUrl = URL.createObjectURL(nextFile);
      imgEl.src = activeObjectUrl;
      imgEl.alt = nextFile.name;
      imgEl.style.display = '';
      return;
    }

    if (nextFile.type.startsWith('text/') || TEXT_EXT_RE.test(nextFile.name)) {
      const currentVersion = readVersion;
      void nextFile
        .slice(0, 8192)
        .text()
        .then((content) => {
          if (currentVersion !== readVersion) return;
          textEl.textContent =
            nextFile.size > 8192
              ? `${content}\n\n... (truncated at 8 KB)`
              : content;
          textEl.style.display = '';
        });
      return;
    }

    binaryEl.textContent = `Binary file ready (${nextFile.size.toLocaleString()} bytes).`;
    binaryEl.style.display = '';
  };

  syncDom(initialProps);

  return {
    update: syncDom,
    dispose: revokeUrl,
  };
};

export default DroppedFilePanel;
