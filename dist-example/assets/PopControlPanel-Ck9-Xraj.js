var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Control deck panel ('control') demonstrating OS window popout and dock-back APIs (\`popoutView\`, \`popoutGroup\`, \`dockBackPopoutView\`).
 * [KO] OS 브라우저 창 팝아웃(\`popoutView\`, \`popoutGroup\`) 및 본체 재도킹(\`dockBackPopoutView\`) API를 시연하는 컨트롤 패널입니다.
 */
export default function PopControlPanel({
  controller,
}: RedDokiaViewRenderProps) {
  const popoutIds = controller.getPopoutViewIds();

  return (
    <div style={{ padding: 20 }}>
      <h3>Pop Control</h3>
      <ul>
        <li>
          Detach tabs or groups into native OS browser windows via{' '}
          <code>window.open</code> while preserving component state
        </li>
        <li>
          Popped-out views:{' '}
          <strong>[{popoutIds.length > 0 ? popoutIds.join(', ') : 'none'}]</strong>
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() =>
            controller.popoutView('monitor-a', { width: 540, height: 380 })
          }
        >
          popoutView(&apos;monitor-a&apos;, &#123; width: 540, height: 380 &#125;)
        </button>
        <button
          type="button"
          onClick={() =>
            controller.popoutGroup('rightTopEdgeBar', { width: 620, height: 420 })
          }
        >
          popoutGroup(&apos;rightTopEdgeBar&apos;, &#123; width: 620, height: 420 &#125;)
        </button>
        <button
          type="button"
          onClick={() => controller.dockBackPopoutView('monitor-a')}
        >
          dockBackPopoutView(&apos;monitor-a&apos;)
        </button>
      </div>
    </div>
  );
}
`;export{e as default};