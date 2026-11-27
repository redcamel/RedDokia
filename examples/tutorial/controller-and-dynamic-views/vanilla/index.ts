import { RedDokia } from 'reddokia';
import { focusLayoutSchema, layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;
container.style.cssText = 'width:100%;height:100%;display:flex;flex-direction:column;';

// [EN] Build an external toolbar outside RedDokia and mount the dock workspace below it.
// [KO] RedDokia 바깥에 외부 툴바를 구성하고, 그 아래 호스트 영역에 도킹 워크스페이스를 마운트합니다.
const toolbar = document.createElement('header');
toolbar.style.cssText =
  'display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 10px;border-bottom:1px solid var(--rd-border);background:var(--rd-group-header-bg);';

const dockHost = document.createElement('div');
dockHost.style.cssText = 'flex:1;min-height:0;';
container.append(toolbar, dockHost);

/**
 * [EN] Controls splitting, Zen maximize, layout presets (`setLayout`), and parameterized dynamic tabs (`openView`) directly on the `dock` controller instance.
 * [KO] 반환된 `dock` 인스턴스에서 분할, Zen 최대화, 레이아웃 전환(`setLayout`), 동적 파라미터 탭 생성(`openView`)을 직접 처리합니다.
 */
export const dock = new RedDokia(dockHost, {
  views: viewsSchema,
  layout: layoutSchema,
});

export const applyFocusLayout = () => dock.setLayout(focusLayoutSchema);

let nextTabIndex = 2;

const addToolbarButton = (label: string, onClick: () => void) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = label;
  btn.addEventListener('click', onClick);
  toolbar.appendChild(btn);
};

// [EN] Wire external toolbar buttons directly to the RedDokia controller methods.
// [KO] 외부 툴바 버튼을 RedDokia 컨트롤러 메서드에 직접 연결합니다.
addToolbarButton('Split Right', () => dock.splitGroup(undefined, 'horizontal'));
addToolbarButton('Zen Maximize', () => dock.toggleMaximizeGroup());
addToolbarButton('+ Spawn Tab from Toolbar', () => {
  const tabIndex = nextTabIndex++;
  dock.openView(`entity-ext-${tabIndex}`, {
    templateId: 'entity-template',
    targetGroupId: 'contents',
    title: `Entity Detail #${tabIndex} (Toolbar)`,
    params: { entityName: `TurretUnit_${tabIndex}`, hp: 100 + tabIndex * 50 },
  });
});
addToolbarButton('Toggle Left', () => dock.toggleEdgeBar('left'));
addToolbarButton('Focus Layout', applyFocusLayout);
addToolbarButton('Reset', () => dock.resetLayout());
