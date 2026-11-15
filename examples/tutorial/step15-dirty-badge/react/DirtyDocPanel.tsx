import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

const pillDirtyStyle: React.CSSProperties = {
  color: 'var(--rd-accent-teal)',
};

const pillSavedStyle: React.CSSProperties = {
  color: 'var(--rd-text-muted)',
};

const saveCleanBtnStyle: React.CSSProperties = {
  borderColor: 'var(--rd-border)',
  color: 'var(--rd-text-muted)',
};

/**
 * [EN] JSON document editor panel ('config-doc') toggling the tab's unsaved indicator (`●`) via `controller.setViewDirty()`.
 * [KO] 텍스트 편집 시 `controller.setViewDirty()`를 호출하여 탭 헤더의 미저장 표시(`●`)를 제어하는 JSON 문서 패널입니다.
 */
export default function DirtyDocPanel({
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const [content, setContent] = React.useState(
    '{\n  "msaa": 4,\n  "hdrToneMapping": "aces"\n}'
  );
  const isDirty = Boolean(viewSpec?.dirty);

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <div className="rd-panel-row">
          <span className="rd-panel-title">AppConfig.json</span>
          <span
            className="rd-panel-pill"
            style={isDirty ? pillDirtyStyle : pillSavedStyle}
          >
            {isDirty ? '● Unsaved' : '✓ Saved'}
          </span>
        </div>
        {/*
          [EN] Clear the dirty indicator on the 'config-doc' tab
          [KO] 'config-doc' 탭의 미저장(dirty) 표시 해제
        */}
        <button
          type="button"
          onClick={() => controller.setViewDirty('config-doc', false)}
          className={
            isDirty ? 'rd-panel-btn rd-panel-btn--primary' : 'rd-panel-btn'
          }
          style={isDirty ? undefined : saveCleanBtnStyle}
        >
          Save Changes
        </button>
      </div>

      {/*
        [EN] Typing in the editor marks the tab as dirty (`dirty: true`)
        [KO] 에디터 내용을 수정하면 즉시 탭을 미저장 상태(`dirty: true`)로 전환
      */}
      <textarea
        value={content}
        onChange={e => {
          setContent(e.target.value);
          controller.setViewDirty('config-doc', true);
        }}
        className="rd-panel-textarea"
      />
    </div>
  );
}
