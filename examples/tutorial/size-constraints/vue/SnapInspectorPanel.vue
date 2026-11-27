<!--
  [EN] Applies `size`, `minSize`/`maxSize`, `fixed: true`, and `snap: true` to control sash resize behavior.
  [KO] `size`, `minSize`/`maxSize`, `fixed: true`, `snap: true`로 패널 크기 제약과 밀어 접기를 제어합니다.
-->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 20px">
    <h3>Snap Collapse Group</h3>
    <ul>
      <li>
        Current width: <strong>{{ Math.round(width) }}px</strong> (bounds:
        <code>180px ~ 360px</code>)
      </li>
      <li>
        <code>snap: true</code> — Drag the left divider past
        <strong>180px</strong> toward the right edge (under 90px) to snap-collapse
        this group shut.
      </li>
    </ul>
  </div>
</template>
