/**
 * [EN] Registers the localized content panel ('locale-content') and the language selector panel ('locale-controls').
 * [KO] 좌측 다국어 콘텐츠 패널('locale-content')과 우측 언어 선택 패널('locale-controls')을 등록합니다.
 */
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import LocaleContentPanel from './LocaleContentPanel.svelte';
import LocaleSelectorPanel from './LocaleSelectorPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'locale-content',
    title: '로케일 & 다국어',
    icon: RedDokiaIcons.FileText,
    component: LocaleContentPanel,
  },
  {
    id: 'locale-controls',
    title: '언어 선택',
    icon: RedDokiaIcons.Sliders,
    closable: false,
    component: LocaleSelectorPanel,
  },
];
