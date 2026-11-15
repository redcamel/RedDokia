import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] WebGPU 3D & Shader Studio layout declared via the Unified Zone Schema (`{ left, leftBottom, center, bottom, right }`).
 * [KO] 통합 Zone 스키마(`{ left, leftBottom, center, bottom, right }`)로 선언한 WebGPU 3D & 셰이더 스튜디오 레이아웃입니다.
 */
export const webgpuStudioLayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left-Top: Scene Hierarchy & Prefabs
  // [KO] 좌상단: 씬 계층 구조 및 프리팹 탭
  left: {
    views: ['scene-hierarchy', 'entity-prefabs'],
    activeViewId: 'scene-hierarchy',
    size: 250,
    minSize: 180,
    maxSize: 420,
    snap: true,
  },

  // [EN] Left-Bottom: Render Graph
  // [KO] 좌하단: 렌더 그래프 패스 뷰
  leftBottom: ['render-graph'],

  // [EN] Center: 3D Viewport & WGSL Shader Editor
  // [KO] 중앙: 실시간 3D 뷰포트 및 WGSL 셰이더 에디터
  center: {
    views: ['viewport-webgpu', 'shader-pbr-main'],
    activeViewId: 'viewport-webgpu',
    minSize: 360,
  },

  // [EN] Bottom: Asset Drawer & GPU Profiler
  // [KO] 하단: 에셋 브라우저 드로어 및 GPU 프로파일러
  bottom: {
    views: ['asset-drawer', 'gpu-profiler'],
    activeViewId: 'asset-drawer',
    minSize: 130,
    snap: true,
  },

  // [EN] Right: Material Inspector & Lighting Environment
  // [KO] 우측: PBR 머티리얼 인스펙터 및 환경광 설정
  right: {
    views: ['material-inspector', 'lighting-env'],
    activeViewId: 'material-inspector',
    size: 280,
    minSize: 210,
    maxSize: 450,
    snap: true,
  },
};
