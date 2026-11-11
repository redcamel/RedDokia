import type { RedDokiaViewSchema } from 'reddokia';
import LiveBoundsPanel from './LiveBoundsPanel.svelte';
import WelcomePanel from './WelcomePanel.svelte';

/**
 * [EN] View registry mapping unique view IDs to tab metadata and Svelte (`.svelte`) components.
 * [KO] 고유 뷰 ID를 탭 메타데이터 및 Svelte 단일 파일 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    // [EN] Unique ID referenced in layoutSchema.ts
    // [KO] layoutSchema.ts의 views 배열에서 참조하는 고유 ID
    id: 'qs-welcome',
    title: 'Welcome.svelte',
    icon: 'Sparkles',
    // [EN] Pass a standard Svelte component directly
    // [KO] 별도 래퍼 없이 표준 .svelte 컴포넌트를 직접 전달
    component: WelcomePanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.svelte',
    icon: 'Layers',
    component: LiveBoundsPanel,
  },
];
