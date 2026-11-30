import type { RedDokiaViewSchema } from 'reddokia';
import boxIcon from '../../../common/icons/box.svg?raw';
import flameIcon from '../../../common/icons/flame.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import LightInspectorPanel from './LightInspectorPanel';
import MeshInspectorPanel from './MeshInspectorPanel';
import ThreeJSViewportPanel from './ThreeJSViewportPanel';

/**
 * [EN] Showcase 04 view registry — registers the Three.js WebGL2 3D Viewport, Mesh Inspector (`Geometry` / `Material` tabs), and Light Inspector panels.
 * [KO] 쇼케이스 04 뷰 레지스트리 — Three.js WebGL2 3D 뷰포트, Mesh 인스펙터(`Geometry` / `Material` 탭), Light 인스펙터 패널을 등록합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'threejs-viewport',
    title: 'Three.js 3D Viewport',
    icon: sparklesIcon,
    closable: false,
    component: ThreeJSViewportPanel,
  },
  {
    id: 'mesh-inspector',
    title: 'Mesh',
    icon: boxIcon,
    closable: false,
    component: MeshInspectorPanel,
  },
  {
    id: 'light-inspector',
    title: 'Light',
    icon: flameIcon,
    closable: false,
    component: LightInspectorPanel,
  },
];
