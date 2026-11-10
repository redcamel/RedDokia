import React, { useEffect, useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step25LayoutSchema } from './layoutSchema';
import { step25ViewsSchema } from './viewsSchema';

const SHELL_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--rd-shell-bg)',
};

const HOST_BAR_STYLE: React.CSSProperties = {
  minHeight: 40,
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '6px 14px',
  background: 'var(--rd-group-header-bg)',
  borderBottom: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  fontSize: 13,
  flexWrap: 'wrap',
  flexShrink: 0,
};

const LABEL_STYLE: React.CSSProperties = {
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
};

const CHIP_BTN_STYLE: React.CSSProperties = {
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
};

const CHIP_BTN_ACTIVE_STYLE: React.CSSProperties = {
  ...CHIP_BTN_STYLE,
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
};

const STAGE_WRAP_STYLE: React.CSSProperties = {
  flex: 1,
  minHeight: 0,
};

export function Step25AutoPersistenceExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const [schemaVer, setSchemaVer] = useState<'v1' | 'v2'>('v1');
  const [mountSeq, setMountSeq] = useState(1);
  const [themeId, setThemeId] = useState<string>(props.defaultThemeId ?? 'dark');
  const { storageKey, storageVersion, ...restProps } = props;

  useEffect(() => {
    if (props.defaultThemeId) setThemeId(props.defaultThemeId);
  }, [props.defaultThemeId]);

  return (
    <div data-reddokia-theme={themeId} style={SHELL_STYLE}>
      <div style={HOST_BAR_STYLE}>
        <strong style={LABEL_STYLE}>storageVersion:</strong>
        <button
          type="button"
          style={schemaVer === 'v1' ? CHIP_BTN_ACTIVE_STYLE : CHIP_BTN_STYLE}
          onClick={() => setSchemaVer('v1')}
        >
          v1
        </button>
        <button
          type="button"
          style={schemaVer === 'v2' ? CHIP_BTN_ACTIVE_STYLE : CHIP_BTN_STYLE}
          onClick={() => setSchemaVer('v2')}
        >
          v2
        </button>
        <button
          type="button"
          style={CHIP_BTN_STYLE}
          onClick={() => setMountSeq(s => s + 1)}
        >
          Remount (Simulate Page Reload #{mountSeq})
        </button>
      </div>
      <div style={STAGE_WRAP_STYLE}>
        <RedDokiaWorkbench
          key={`${schemaVer}-${mountSeq}`}
          views={step25ViewsSchema}
          defaultLayout={step25LayoutSchema}
          storageKey={storageKey ?? 'reddokia-tutorial-step25'}
          storageVersion={storageVersion ?? schemaVer}
          showTopBar={false}
          showStatusBar={false}
          showEdgeBars={false}
          {...restProps}
          onLayoutChange={state => {
            setThemeId(state.themeId);
            restProps.onLayoutChange?.(state);
          }}
        />
      </div>
    </div>
  );
}

export default Step25AutoPersistenceExample;
