import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Groups multiple views in one tab bar and configures icons (`RedDokiaIcons`), `closable: false`, and `activeViewId`.
 * [KO] 여러 뷰를 하나의 탭 그룹으로 묶고 `RedDokiaIcons`, `closable: false`, `activeViewId`를 설정합니다.
 */
export default function ProblemsPanel(container: HTMLElement, ctx: RedDokiaViewRenderProps) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>${ctx.viewSchema?.title || ctx.viewId}</h3>
      <ul>
        <li>Props: <code>viewId: ${ctx.viewId}</code> · <code>closable: ${String(ctx.viewSchema?.closable !== false)}</code></li>
        <li>Selected initially via <code>activeViewId: 'problems'</code> in <code>{ children: ['console', 'problems'], activeViewId: 'problems' }</code></li>
        <li>Without <code>activeViewId</code>, the first view in <code>children</code> is selected by default</li>
      </ul>
    </div>
  `;
}
