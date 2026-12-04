<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ text?: string; class?: string }>(), { text: 'VIDEO', class: '' });
</script>

<template>
  <span :class="cn('video-text bg-clip-text font-black tracking-tight text-transparent select-none', props.class)">{{ props.text }}</span>
</template>

<style scoped>
.video-text { background-image: linear-gradient(90deg, #f472b6, #facc15, #34d399, #22d3ee, #a78bfa, #f472b6); background-size: 400% 400%; animation: video-flow 6s ease infinite; }
@keyframes video-flow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
</style>
