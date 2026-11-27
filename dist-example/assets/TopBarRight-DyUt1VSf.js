var e=`import type { RedDokiaSlotRenderProps } from 'reddokia';

/**
 * [EN] Custom TopBar right-side component (\`topBar.renderRight\`) toggling between dark and light themes.
 * [KO] 상단바 우측 슬롯(\`topBar.renderRight\`)에서 다크/라이트 테마를 전환하는 컴포넌트입니다.
 */
export default function TopBarRight({
  controller,
  layoutState,
}: RedDokiaSlotRenderProps) {
  const nextTheme = layoutState.themeId === 'dark' ? 'light' : 'dark';
  return (
    <button type="button" onClick={() => controller.setTheme(nextTheme)}>
      Switch to {nextTheme === 'light' ? 'Light' : 'Dark'} Theme
    </button>
  );
}
`;export{e as default};