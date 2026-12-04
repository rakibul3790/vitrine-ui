<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ text?: string; class?: string }>(), { text: 'Aurora', class: '' });
</script>

<template>
  <span :class="cn('aurora-text bg-clip-text text-transparent', props.class)">{{ props.text }}</span>
</template>

<style scoped>
.aurora-text { background-image: linear-gradient(110deg, #22d3ee, #a78bfa, #f472b6, #facc15, #22d3ee); background-size: 300% 100%; animation: aurora-shift 8s ease infinite; }
@keyframes aurora-shift { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
</style>
