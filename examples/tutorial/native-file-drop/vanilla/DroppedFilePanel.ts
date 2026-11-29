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
    <div style="padding: 18px; line-height: 1.65">
      <h3 data-title style="margin: 0 0 8px"></h3>
      <div data-empty style="display: none">
        <p style="margin: 0 0 10px; opacity: 0.85">
          <code>onExternalNativeDrop</code> intercepts OS file drops and spawns a tab from <code>templateId: 'dropped-file'</code> with the dropped <code>File</code> passed in <code>params.file</code>.
        </p>
        <p style="margin: 0; font-size: 14px; opacity: 0.65">
          Try dragging any local image, text, JSON, or Markdown file from Finder / Explorer onto any docking zone.
        </p>
      </div>
      <p data-meta style="display: none; margin: 0 0 12px; opacity: 0.85">
        Received via <code>onExternalNativeDrop</code> in <code>params.file</code> (<code data-mime></code> · <span data-size></span> KB).
      </p>
      <img
        data-img
        alt=""
        style="display: none; max-width: 100%; max-height: 360px; border-radius: 6px; border: 1px solid var(--rd-border); object-fit: contain"
      />
      <pre
        data-text
        style="display: none; margin: 0; padding: 10px 12px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-group-header-bg); color: var(--rd-text-main); max-height: 360px; overflow: auto; white-space: pre-wrap; word-break: break-word; font-size: 13px; line-height: 1.5"
      ></pre>
      <p data-binary style="display: none; margin: 0; opacity: 0.85"></p>
      <p data-file-hint style="display: none; margin: 10px 0 0; font-size: 14px; opacity: 0.65">
        Try dropping another file onto a split edge or tab bar to open additional tabs from <code>templateId: 'dropped-file'</code>.
      </p>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const emptyEl = container.querySelector<HTMLElement>('[data-empty]')!;
  const metaEl = container.querySelector<HTMLElement>('[data-meta]')!;
  const mimeEl = container.querySelector<HTMLElement>('[data-mime]')!;
  const sizeEl = container.querySelector<HTMLElement>('[data-size]')!;
  const imgEl = container.querySelector<HTMLImageElement>('[data-img]')!;
  const textEl = container.querySelector<HTMLElement>('[data-text]')!;
  const binaryEl = container.querySelector<HTMLElement>('[data-binary]')!;
  const fileHintEl = container.querySelector<HTMLElement>('[data-file-hint]')!;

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
      fileHintEl.style.display = 'none';
      return;
    }

    emptyEl.style.display = 'none';
    metaEl.style.display = '';
    fileHintEl.style.display = '';
    mimeEl.textContent = String(props.params?.mimeType ?? '');
    sizeEl.textContent = String(props.params?.sizeKb ?? 1);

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
