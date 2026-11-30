import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] RedGPU WebGPU 3D Studio showcase proving 100% Zero-Unmount across Docked Grid, In-App Floating, and Native OS Pop-out windows.
 * [KO] 도킹 그리드, 인앱 플로팅 창, 네이티브 OS 팝아웃 창 간 이동 시 100% Zero-Unmount를 증명하는 RedGPU WebGPU 3D 스튜디오 쇼케이스입니다.
 */
export default function App() {
  return <RedDokia views={viewsSchema} layout={layoutSchema} />;
}
