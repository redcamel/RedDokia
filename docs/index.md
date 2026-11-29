---
layout: home
head:
  - - meta
    - name: robots
      content: noindex, follow

hero:
  name: "RedDokia Documentation"
  tagline: "Select your preferred language / 문서를 열람할 언어를 선택해 주세요."
  actions:
    - theme: brand
      text: "English Documentation →"
      link: /en/
    - theme: alt
      text: "한국어 문서 →"
      link: /ko/
---

<script setup>
import { onMounted } from 'vue';
import { withBase } from 'vitepress';

onMounted(() => {
  let target = 'en/';
  try {
    const saved = window.localStorage.getItem('reddokia-pg-lang');
    if (saved === 'ko' || saved === 'en') {
      target = `${saved}/`;
    } else if (navigator.language && navigator.language.toLowerCase().startsWith('ko')) {
      target = 'ko/';
    }
  } catch {
    // Fallback to English locale
  }
  window.location.replace(withBase(`/${target}`));
});
</script>
