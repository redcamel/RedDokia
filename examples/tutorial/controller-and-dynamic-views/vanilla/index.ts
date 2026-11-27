import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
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
 * [EN] Controls RedDokia from an external `<header>` toolbar and spawns parameterized dynamic tabs (`openView` + `templateId`).
 * [KO] 외부 `<header>` 툴바에서 `dock` 컨트롤러를 제어하고 런타임 동적 파라미터 탭(`openView` + `templateId`)을 생성합니다.
 */
export const dock = new RedDokia(dockHost, {
  views: viewsSchema,
  layout: layoutSchema,
});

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
addToolbarButton('+ Spawn Tab', () => {
  const tabIndex = nextTabIndex++;
  dock.openView(`entity-ext-${tabIndex}`, {
    templateId: 'entity-template',
    targetGroupId: 'contents',
    title: `Entity Detail #${tabIndex}`,
    params: { entityName: `TurretUnit_${tabIndex}`, hp: 100 + tabIndex * 50 },
  });
});
addToolbarButton('Toggle Sidebar', () => dock.toggleEdgeBar('left'));
addToolbarButton('Reset', () => dock.resetLayout());
