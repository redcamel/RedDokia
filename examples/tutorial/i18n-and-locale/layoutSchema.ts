import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single-panel workspace ('locale-studio') where switching between 'ko', 'en', and 'ja' immediately updates panel copy, tab title, and RedDokia built-in menus/tooltips.
 * [KO] 단일 패널('locale-studio')에서 'ko'/'en'/'ja' 전환 시 패널 본문, 탭 제목, RedDokia 내장 우클릭 메뉴·툴팁이 함께 바뀌는 구성을 보여줍니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['locale-studio'],
};
