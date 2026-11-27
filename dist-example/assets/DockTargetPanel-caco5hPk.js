var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Right dock target panel explaining how tabs can be moved across groups or torn off without unmounting.
 * [KO] 탭을 다른 그룹으로 옮기거나 플로팅 창으로 분리해도 상태가 유지됨을 안내하는 도킹 타겟 패널입니다.
 */
export default function DockTargetPanel({
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Dock Target</h3>
      <ul>
        <li>
          Drag <code>Stateful Counter</code> here to verify zero-unmount across
          splits
        </li>
        <li>
          Or detach this right column into a floating window via{' '}
          <code>floatView()</code>
        </li>
      </ul>
      <button
        type="button"
        onClick={() =>
          controller.floatView('dock-target', {
            left: 140,
            top: 90,
            width: 300,
            height: 200,
          })
        }
      >
        Float &quot;Dock Target&quot;
      </button>
    </div>
  );
}
`;export{e as default};