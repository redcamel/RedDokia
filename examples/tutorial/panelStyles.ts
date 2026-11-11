/** Shared inline style tokens for tutorial example panels, mapped to `--rd-*` theme variables. */
import './panelStyles.css';
import type React from 'react';

// Base style primitives (using explicit px units for cross-framework compatibility)
const badgeBase: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '6px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)'
};

const btnBase: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)'
};

const heroBase: React.CSSProperties = {
  marginTop: '10px',
  fontSize: '22px',
  fontWeight: 700,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent)'
};

export const panelStyles = Object.freeze({
  // Containers & flex layout
  root: {
    height: '100%',
    boxSizing: 'border-box',
    padding: '18px',
    background: 'var(--rd-editor-bg)',
    color: 'var(--rd-text-main)',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    overflow: 'auto',
    fontSize: '14px',
    lineHeight: 1.6
  } satisfies React.CSSProperties,

  rootBetween: {
    height: '100%',
    boxSizing: 'border-box',
    padding: '18px',
    background: 'var(--rd-editor-bg)',
    color: 'var(--rd-text-main)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '14px',
    overflow: 'auto',
    fontSize: '14px',
    lineHeight: 1.6
  } satisfies React.CSSProperties,

  rootAlt: {
    height: '100%',
    boxSizing: 'border-box',
    padding: '18px',
    background: 'var(--rd-panel-bg)',
    color: 'var(--rd-text-main)',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    overflow: 'auto',
    fontSize: '14px',
    lineHeight: 1.6
  } satisfies React.CSSProperties,

  col: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  } satisfies React.CSSProperties,

  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap'
  } satisfies React.CSSProperties,

  rowBetween: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    flexWrap: 'wrap'
  } satisfies React.CSSProperties,

  // Cards
  card: {
    padding: '14px 16px',
    borderRadius: '10px',
    background: 'var(--rd-panel-bg)',
    border: '1px solid var(--rd-border)'
  } satisfies React.CSSProperties,

  monoCard: {
    padding: '14px 16px',
    borderRadius: '10px',
    background: 'var(--rd-panel-bg)',
    border: '1px solid var(--rd-border)',
    fontFamily: 'var(--rd-font-mono)',
    fontSize: '13px',
    lineHeight: 1.65,
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  // Badges & pills
  badge: badgeBase,

  badgeAccent: {
    ...badgeBase,
    color: 'var(--rd-accent)'
  } satisfies React.CSSProperties,

  badgeTeal: {
    ...badgeBase,
    color: 'var(--rd-accent-teal)'
  } satisfies React.CSSProperties,

  badgeSuccess: {
    ...badgeBase,
    color: 'var(--rd-color-success)'
  } satisfies React.CSSProperties,

  badgeWarning: {
    ...badgeBase,
    color: 'var(--rd-color-warning)'
  } satisfies React.CSSProperties,

  pill: {
    ...badgeBase,
    borderRadius: '999px'
  } satisfies React.CSSProperties,

  // Typography & code readouts
  title: {
    margin: 0,
    fontSize: '18px',
    fontWeight: 700,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    color: 'var(--rd-text-main)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  titleTeal: {
    margin: 0,
    fontSize: '18px',
    fontWeight: 700,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    color: 'var(--rd-accent-teal)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  titleSpaced: {
    margin: '10px 0 6px',
    fontSize: '18px',
    fontWeight: 700,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    color: 'var(--rd-text-main)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  subHeading: {
    margin: 0,
    fontSize: '16px',
    fontWeight: 600,
    lineHeight: 1.4,
    color: 'var(--rd-text-main)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  body: {
    margin: 0,
    fontSize: '14px',
    lineHeight: 1.6,
    color: 'var(--rd-text-muted)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  inlineCode: {
    fontFamily: 'var(--rd-font-mono)',
    fontSize: '13px',
    padding: '2px 6px',
    borderRadius: '5px',
    background: 'var(--rd-panel-bg)',
    border: '1px solid var(--rd-border)',
    color: 'var(--rd-text-main)'
  } satisfies React.CSSProperties,

  monoMeta: {
    fontSize: '13px',
    lineHeight: 1.6,
    fontFamily: 'var(--rd-font-mono)',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--rd-text-muted)'
  } satisfies React.CSSProperties,

  codeReadout: {
    fontSize: '13px',
    fontFamily: 'var(--rd-font-mono)',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--rd-accent-teal)'
  } satisfies React.CSSProperties,

  // Hero metric readouts
  heroBounds: heroBase,

  heroWarning: {
    ...heroBase,
    color: 'var(--rd-color-warning)'
  } satisfies React.CSSProperties,

  heroTeal: {
    ...heroBase,
    color: 'var(--rd-accent-teal)'
  } satisfies React.CSSProperties,

  // Buttons & form controls
  btn: btnBase,

  btnMono: {
    ...btnBase,
    fontFamily: 'var(--rd-font-mono)'
  } satisfies React.CSSProperties,

  btnPrimary: {
    ...btnBase,
    background: 'var(--rd-accent)',
    borderColor: 'var(--rd-accent)',
    color: 'var(--rd-text-on-accent, #ffffff)'
  } satisfies React.CSSProperties,

  input: {
    minHeight: '36px',
    boxSizing: 'border-box',
    padding: '8px 14px',
    borderRadius: '8px',
    background: 'var(--rd-panel-bg)',
    border: '1px solid var(--rd-border)',
    color: 'var(--rd-text-main)',
    fontFamily: 'var(--rd-font-mono)',
    fontSize: '13.5px',
    outline: 'none'
  } satisfies React.CSSProperties,

  textarea: {
    flex: 1,
    minHeight: '110px',
    boxSizing: 'border-box',
    padding: '14px 16px',
    borderRadius: '10px',
    border: '1px solid var(--rd-border)',
    background: 'var(--rd-panel-bg)',
    color: 'var(--rd-text-main)',
    fontFamily: 'var(--rd-font-mono)',
    fontSize: '13px',
    lineHeight: 1.65,
    resize: 'none',
    outline: 'none'
  } satisfies React.CSSProperties
});
