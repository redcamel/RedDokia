import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two side-by-side panels pairing 'locale-studio' (left) with 'context-test' (right) so switching locales can be verified immediately by right-clicking the right tab header.
 * [KO] 좌측 로케일 스튜디오('locale-studio')에서 언어를 전환한 뒤 바로 우측 탭('context-test')을 우클릭해 다국어 반영을 확인할 수 있도록 2패널로 구성합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [['locale-studio'], ['context-test']],
  },
};
