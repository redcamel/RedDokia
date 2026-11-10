import type React from 'react';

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

/**
 * 튜토리얼 데모 뷰 패널(`examples/tutorial/* /panels.tsx`)에서 공통으로 재사용하는
 * 정적 Zero-Allocation `--rd-*` 테마 변수 기반 UI 스타일 프리셋입니다.
 *
 * - 렌더링 루프 내 임시 스타일 객체 생성을 방지하기 위해 모듈 로드 시 단일 정적 참조로 동결됩니다.
 * - `.agents/rules/ui-design-and-typography.md`의 최소 폰트(`>= 12px`), 본문(`14px`), 타이틀(`18px`), 버튼(`34px+`) 규격을 준수합니다.
 */
export const panelStyles = Object.freeze({
  /** 기본 세로 스택 패널 루트 컨테이너 */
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

  /** 상단 정보 + 하단 액션 바 분리형 패널 루트 컨테이너 */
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

  /** 보조 서피스(`--rd-panel-bg`) 배경의 사이드바/인스펙터용 패널 루트 */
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

  /** 세로 스택 섹션 */
  col: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10
  } satisfies React.CSSProperties,

  /** 가로 버튼/아이템 플렉스 행 */
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap'
  } satisfies React.CSSProperties,

  /** 좌우 양끝 정렬 플렉스 행 */
  rowBetween: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    flexWrap: 'wrap'
  } satisfies React.CSSProperties,

  /** 일반 정보 카드 박스 */
  card: {
    padding: '14px 16px',
    borderRadius: 10,
    background: 'var(--rd-panel-bg)',
    border: '1px solid var(--rd-border)'
  } satisfies React.CSSProperties,

  /** 기하학·상태 수치 표시용 모노스페이스 카드 박스 */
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

  /** 기본 모노 배지 */
  badge: badgeBase,

  /** 강조 블루/액센트 모노 배지 */
  badgeAccent: {
    ...badgeBase,
    color: 'var(--rd-accent)'
  } satisfies React.CSSProperties,

  /** 강조 틸(Teal) 모노 배지 */
  badgeTeal: {
    ...badgeBase,
    color: 'var(--rd-accent-teal)'
  } satisfies React.CSSProperties,

  /** 성공(Success) 시맨틱 모노 배지 */
  badgeSuccess: {
    ...badgeBase,
    color: 'var(--rd-color-success)'
  } satisfies React.CSSProperties,

  /** 경고(Warning) 시맨틱 모노 배지 */
  badgeWarning: {
    ...badgeBase,
    color: 'var(--rd-color-warning)'
  } satisfies React.CSSProperties,

  /** 캡슐형(`border-radius: 999px`) 상태 필 배지 */
  pill: {
    ...badgeBase,
    borderRadius: 999
  } satisfies React.CSSProperties,

  /** 패널 메인 타이틀 (`18px`) */
  title: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    color: 'var(--rd-text-main)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  /** 강조 컬러 패널 메인 타이틀 (`18px`) */
  titleTeal: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    color: 'var(--rd-accent-teal)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  /** 배지 아래 간격이 포함된 패널 타이틀 (`18px`) */
  titleSpaced: {
    margin: '10px 0 6px',
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: '-0.015em',
    lineHeight: 1.35,
    color: 'var(--rd-text-main)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  /** 패널 서브 헤딩 (`16px`) */
  subHeading: {
    margin: 0,
    fontSize: 16,
    fontWeight: 600,
    lineHeight: 1.4,
    color: 'var(--rd-text-main)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  /** 본문 설명 텍스트 (`14px`) */
  body: {
    margin: 0,
    fontSize: 14,
    lineHeight: 1.6,
    color: 'var(--rd-text-muted)',
    fontVariantNumeric: 'tabular-nums'
  } satisfies React.CSSProperties,

  /** 인라인 `<code>` 토큰 스타일 (`13px`) */
  inlineCode: {
    fontFamily: 'var(--rd-font-mono)',
    fontSize: 13,
    padding: '2px 6px',
    borderRadius: 5,
    background: 'var(--rd-panel-bg)',
    border: '1px solid var(--rd-border)',
    color: 'var(--rd-text-main)'
  } satisfies React.CSSProperties,

  /** 모노스페이스 보조 메타 텍스트 (`13px`) */
  monoMeta: {
    fontSize: 13,
    lineHeight: 1.6,
    fontFamily: 'var(--rd-font-mono)',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--rd-text-muted)'
  } satisfies React.CSSProperties,

  /** 모노스페이스 강조 리드아웃 (`13px`) */
  codeReadout: {
    fontSize: 13,
    fontFamily: 'var(--rd-font-mono)',
    fontVariantNumeric: 'tabular-nums',
    color: 'var(--rd-accent-teal)'
  } satisfies React.CSSProperties,

  /** 실시간 픽셀 크기 대형 숫자 표시 (`22px`) */
  heroBounds: heroBase,

  /** 고정 폭/경고 강조 대형 숫자 표시 (`22px`) */
  heroWarning: {
    ...heroBase,
    color: 'var(--rd-color-warning)'
  } satisfies React.CSSProperties,

  /** 스냅/틸 강조 대형 숫자 표시 (`22px`) */
  heroTeal: {
    ...heroBase,
    color: 'var(--rd-accent-teal)'
  } satisfies React.CSSProperties,

  /** 기본 보조 액션 버튼 (`minHeight: 34px`) */
  btn: btnBase,

  /** 모노스페이스 액션 버튼 (`minHeight: 34px`) */
  btnMono: {
    ...btnBase,
    fontFamily: 'var(--rd-font-mono)'
  } satisfies React.CSSProperties,

  /** 주요 강조 액션 버튼 (`minHeight: 34px`) */
  btnPrimary: {
    ...btnBase,
    background: 'var(--rd-accent)',
    borderColor: 'var(--rd-accent)',
    color: 'var(--rd-text-on-accent, #ffffff)'
  } satisfies React.CSSProperties,

  /** 텍스트 입력 필드 (`minHeight: 36px`) */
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

  /** 코드/메모 입력용 텍스트영역 */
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
  } satisfies React.CSSProperties,

  /** 외부 호스트 컨트롤 바(`index.tsx` 상단 데모 툴바 등) */
  hostToolbar: {
    padding: '8px 12px',
    background: 'var(--rd-group-header-bg)',
    borderBottom: '1px solid var(--rd-border)',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
    flexShrink: 0
  } satisfies React.CSSProperties
});
