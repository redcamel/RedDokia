var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM dock target panel in the right column.
 * [KO] 우측 컬럼의 도킹 타겟 순수 DOM 패널입니다.
 */
const DockTargetPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Dock Target</h3>
      <ul>
        <li>Drag <code>Stateful Counter</code> here to verify zero-unmount across splits</li>
        <li>Or detach this right column into a floating window via <code>floatView()</code></li>
      </ul>
      <button type="button" data-float-target>Float "Dock Target"</button>
    </div>
  \`;

  const btn = container.querySelector<HTMLButtonElement>('[data-float-target]')!;
  btn.addEventListener('click', () => {
    currentProps.controller.floatView('dock-target', {
      left: 140,
      top: 90,
      width: 300,
      height: 200,
    });
  });

  return {
    update: (props: RedDokiaViewRenderProps) => {
      currentProps = props;
    },
  };
};

export default DockTargetPanel;
`;export{e as default};