var e=`<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
<\/script>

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
`;export{e as default};