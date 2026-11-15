/**
 * [EN] A panel is just a standard React component — no special wrapper or props required.
 * [KO] 패널은 특별한 래퍼나 Props 없이 평범한 React 컴포넌트로 작성합니다.
 */
export default function WelcomePanel() {
  return (
    <div style={{ padding: 20 }}>
      <h3>Hello RedDokia! 👋</h3>
      <p>Drag the divider or tab header to rearrange panels.</p>
    </div>
  );
}
