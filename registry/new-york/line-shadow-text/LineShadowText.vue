<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ text?: string; class?: string }>(), { text: 'Shadow', class: '' });
</script>

<template>
  <span :class="cn('line-shadow inline-block font-black tracking-tight', props.class)">{{ props.text }}</span>
</template>

<style scoped>
.line-shadow { color: #111827; text-shadow: 1px 1px 0 #22d3ee, 2px 2px 0 #22d3ee, 3px 3px 0 #22d3ee, 4px 4px 0 #22d3ee, 5px 5px 0 #22d3ee, 6px 6px 0 #22d3ee, 8px 8px 0 rgba(34, 211, 238, 0.5), 12px 12px 0 rgba(34, 211, 238, 0.25); animation: shadow-slide 3s ease-in-out infinite alternate; }
@keyframes shadow-slide { from { text-shadow: 1px 1px 0 #22d3ee, 2px 2px 0 #22d3ee, 3px 3px 0 #22d3ee, 4px 4px 0 #22d3ee, 5px 5px 0 #22d3ee, 6px 6px 0 #22d3ee, 8px 8px 0 rgba(34, 211, 238, 0.5), 12px 12px 0 rgba(34, 211, 238, 0.25); } to { text-shadow: -1px 1px 0 #a78bfa, -2px 2px 0 #a78bfa, -3px 3px 0 #a78bfa, -4px 4px 0 #a78bfa, -5px 5px 0 #a78bfa, -6px 6px 0 #a78bfa, -8px 8px 0 rgba(167, 139, 250, 0.5), -12px 12px 0 rgba(167, 139, 250, 0.25); } }
</style>
