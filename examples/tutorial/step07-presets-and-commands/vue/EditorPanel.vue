<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <!--
    [EN] Main code editor panel ('editor') demonstrating preset switching via the TopBar Layout menu and Command Palette (`Ctrl+K`).
    [KO] 상단바 `Layout` 메뉴로 프리셋을 전환하고 커맨드 팔레트(`Ctrl+K`)를 여는 메인 코드 에디터 패널입니다.
  -->
  <div style="padding: 20px">
    <h3>EngineLoop.ts ({{ Math.round(width) }} × {{ Math.round(height) }}px)</h3>
    <ul>
      <li>
        Switch workspace presets (<code>Coding</code>, <code>Debug (50/50)</code>,
        <code>Deep Focus</code>) from the TopBar <code>Layout</code> menu or
        <code>Ctrl+K</code>
      </li>
      <li>
        Press <code>Ctrl+K</code> to run custom commands registered in
        <code>commands</code>
      </li>
    </ul>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <button type="button" @click="controller.openCommandPalette()">
        Command Palette (Ctrl+K)
      </button>
      <button type="button" @click="controller.activateView('debugger')">
        Focus Debugger
      </button>
      <button type="button" @click="controller.activateView('console')">
        Focus Console
      </button>
      <button type="button" @click="controller.resetLayout()">
        Reset Layout
      </button>
    </div>
  </div>
</template>
