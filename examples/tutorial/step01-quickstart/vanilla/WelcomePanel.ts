/**
 * [EN] A Vanilla panel receives its host DOM element (`container`).
 * [KO] Vanilla 패널은 마운트될 DOM 엘리먼트(`container`)를 전달받습니다.
 */
export default function WelcomePanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Hello RedDokia! 👋</h3>
      <p>Drag the divider or tab header to rearrange panels.</p>
    </div>
  `;
}
