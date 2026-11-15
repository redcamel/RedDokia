import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single `center` group hosting 2 renamable shader tabs and 1 locked configuration tab.
 * [KO] 인라인 이름 변경(F2/더블클릭)이 가능한 셰이더 탭 2개와 이름 변경이 잠긴 설정 탭 1개를 담는 레이아웃입니다.
 */
export const step13LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] 'shader-a' and 'shader-b' allow inline rename; 'locked-config' sets renamable: false
  // [KO] 'shader-a', 'shader-b'는 인라인 이름 변경 허용, 'locked-config'는 renamable: false 잠금
  center: ['shader-a', 'shader-b', 'locked-config'],
};
