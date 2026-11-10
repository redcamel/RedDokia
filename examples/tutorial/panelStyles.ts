/** Shared inline style tokens for tutorial example panels, mapped to `--rd-*` theme variables. */
import type React from 'react';

// Base style primitives
const badgeBase: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)'
};

const btnBase: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)'
};

const heroBase: React.CSSProperties = {
  marginTop: 10,
  fontSize: 22,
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
    padding: 18,
    background: 'var(--rd-editor-bg)',
    color: 'var(--rd-text-main)',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    overflow: 'auto',
    fontSize: 14,
    lineHeight: 1.6
  } satisfies React.CSSProperties,

  rootBetween: {
    height: '100%',
    boxSizing: 'border-box',
    padding: 18,
    background: 'var(--rd-editor-bg)',
    color: 'var(--rd-text-main)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: 14,
    overflow: 'auto',
    fontSize: 14,
    lineHeight: 1.6
  } satisfies React.CSSProperties,

  rootAlt: {
    height: '100%',
    boxSizing: 'border-box',
    padding: 18,
    background: 'var(--rd-panel-bg)',
    color: 'var(--rd-text-main)',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    overflow: 'auto',
    fontSize: 14,
    lineHeight: 1.6
  } satisfies React.CSSProperties,

  col: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  } satisfies React.CSSProperties,

  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap'
  } satisfies React.CSSProperties,

  rowBetween: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    flexWrap: 'wrap'
  } satisfies React.CSSProperties,

  // Cards
  card: {
    padding: '14px 16px',
    borderRadius: 10,
    background: 'var(--rd-panel-bg)',
    border: '1px solid var(--rd-border)'
  } satisfies React.CSSProperties,

  monoCard: {
    padding: '14px 16px',
    borderRadius: 10,
    background: 'var(--rd-panel-bg)',
    border: '1px solid var(--rd-border)',
    fontFamily: 'var(--rd-font-mono)',
    fontSize: 13,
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
    borderRadius: 999
  } satisfies React.CSSProperties,

  // Typography & code readouts
  title: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    color: 'var(--rd-text-main)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  titleTeal: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    color: 'var(--rd-accent-teal)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  titleSpaced: {
    margin: '10px 0 6px',
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    color: 'var(--rd-text-main)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  subHeading: {
    margin: 0,
    fontSize: 16,
    fontWeight: 600,
    lineHeight: 1.4,
    color: 'var(--rd-text-main)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  body: {
    margin: 0,
    fontSize: 14,
    lineHeight: 1.6,
    color: 'var(--rd-text-muted)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  inlineCode: {
    fontFamily: 'var(--rd-font-mono)',
    fontSize: 13,
    padding: '2px 6px',
    borderRadius: 5,
    background: 'var(--rd-panel-bg)',
    border: '1px solid var(--rd-border)',
    color: 'var(--rd-text-main)'
  } satisfies React.CSSProperties,

  monoMeta: {
    fontSize: 13,
    lineHeight: 1.6,
    fontFamily: 'var(--rd-font-mono)',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--rd-text-muted)'
  } satisfies React.CSSProperties,

  codeReadout: {
    fontSize: 13,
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
    minHeight: 36,
    boxSizing: 'border-box',
    padding: '8px 14px',
    borderRadius: 8,
    background: 'var(--rd-panel-bg)',
    border: '1px solid var(--rd-border)',
    color: 'var(--rd-text-main)',
    fontFamily: 'var(--rd-font-mono)',
    fontSize: 13.5,
    outline: 'none'
  } satisfies React.CSSProperties,

  textarea: {
    flex: 1,
    minHeight: 110,
    boxSizing: 'border-box',
    padding: '14px 16px',
    borderRadius: 10,
    border: '1px solid var(--rd-border)',
    background: 'var(--rd-panel-bg)',
    color: 'var(--rd-text-main)',
    fontFamily: 'var(--rd-font-mono)',
    fontSize: 13,
    lineHeight: 1.65,
    resize: 'none',
    outline: 'none'
  } satisfies React.CSSProperties
});
