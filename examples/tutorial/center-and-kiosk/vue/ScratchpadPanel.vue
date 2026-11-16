<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Normal tool panel in `left` that collapses automatically when its last tab is closed.
    [KO] 마지막 탭을 닫으면 `left` 그룹이 자동으로 접히는 일반 도구 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>Scratchpad</h3>
    <ul>
      <li>Standard <code>left</code> sidebar group</li>
      <li>
        Closing this tab collapses the group automatically so the center stage
        expands
      </li>
    </ul>
    <button type="button" @click="controller.closeView(viewId)">
      Close Scratchpad Tab
    </button>
  </div>
</template>
