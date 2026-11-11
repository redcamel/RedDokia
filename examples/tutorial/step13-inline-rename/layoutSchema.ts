import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single-group layout hosting 2 renamable shader tabs and 1 locked configuration tab.
 * [KO] 이름 변경이 가능한 셰이더 탭 2개와 잠긴 설정 탭 1개를 포함하는 단일 그룹 레이아웃입니다.
 */
export const step13LayoutSchema: RedDokiaLayoutSchema = {
  id: 'ren-root',
  type: 'row',
  children: [
    {
      id: 'ren-stage',
      centerStage: true,
      // [EN] 'ren-shader-a' and 'ren-shader-b' allow inline rename; 'ren-locked-config' sets renamable: false
      // [KO] 'ren-shader-a', 'ren-shader-b'는 인라인 이름 변경 허용, 'ren-locked-config'는 renamable: false 잠금
      views: ['ren-shader-a', 'ren-shader-b', 'ren-locked-config'],
      weight: 100,
    },
  ],
};
