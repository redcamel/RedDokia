import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-panel layout pairing localized content ('locale-content', left) with the language selector ('locale-controls', right).
 * [KO] 좌측 다국어 콘텐츠('locale-content')와 우측 언어 선택 패널('locale-controls')을 나란히 배치한 2분할 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      ['locale-content'],
      {
        size: 340,
        children: ['locale-controls'],
      },
    ],
  },
};
