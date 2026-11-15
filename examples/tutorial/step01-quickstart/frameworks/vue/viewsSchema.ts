import type { RedDokiaViewSchema } from 'reddokia';
import LiveBoundsPanel from './LiveBoundsPanel.vue';
import WelcomePanel from './WelcomePanel.vue';

/**
 * [EN] Register the two Hello World panels.
 * [KO] 화면에 띄울 2개의 패널 컴포넌트를 등록합니다.
 */
export const step01ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'qs-welcome', title: 'Hello', component: WelcomePanel },
  { id: 'qs-inspector', title: 'Preview', component: LiveBoundsPanel },
];
