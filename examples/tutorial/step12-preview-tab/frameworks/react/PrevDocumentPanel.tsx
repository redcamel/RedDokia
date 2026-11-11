import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const pillPreviewStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent-teal)',
};

const pillPermanentStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent)',
};

const snippetPreStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
  margin: 0,
  overflow: 'auto',
};

const promoteBtnStyle: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  borderColor: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
  alignSelf: 'flex-start',
};

/**
 * [EN] Document editor panel displaying `preview` state and allowing promotion to a permanent tab.
 * [KO] 탭의 `preview` 상태를 표시하고 영구 탭 승격(`promotePreviewView`)을 지원하는 문서 패널입니다.
 */
export default function PrevDocumentPanel({
  viewId,
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const isPreview = Boolean(viewSpec?.preview);
  return (
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <span style={isPreview ? pillPreviewStyle : pillPermanentStyle}>
          {isPreview ? 'PREVIEW (ITALIC)' : 'PERMANENT TAB'}
        </span>
      </div>

      <div className="rd-panel-body">
        {isPreview
          ? 'Single-clicking in the explorer reuses a single italic preview slot without cluttering your tab bar.'
          : 'This document has been promoted to a permanent tab and will stay open when previewing other files.'}
      </div>

      <pre style={snippetPreStyle}>
        {(viewSpec?.params?.snippet as string) ?? ''}
      </pre>
      {/*
        [EN] Promote this preview tab to a permanent tab programmatically
        [KO] 현재 프리뷰 탭을 영구 탭으로 프로그래밍 방식 승격
      */}
      {isPreview && (
        <button
          type="button"
          onClick={() => controller.promotePreviewView(viewId)}
          style={promoteBtnStyle}
        >
          Promote to Permanent Tab
        </button>
      )}
    </div>
  );
}
