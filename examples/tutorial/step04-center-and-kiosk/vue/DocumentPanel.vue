<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Document panel in `center` that reveals `renderEmptyCenter` when all document tabs are closed.
    [KO] `center`의 문서 탭을 모두 닫으면 `renderEmptyCenter` 시작 화면을 보여주는 문서 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>{{ viewSpec?.title ?? viewId }}</h3>
    <ul>
      <li>Protected <code>center</code> document stage</li>
      <li>
        Closing both document tabs keeps <code>center</code> open and renders
        <code>renderEmptyCenter</code>
      </li>
    </ul>
    <button type="button" @click="controller.closeView(viewId)">
      Close This Tab ({{ viewSpec?.title ?? viewId }})
    </button>
  </div>
</template>
