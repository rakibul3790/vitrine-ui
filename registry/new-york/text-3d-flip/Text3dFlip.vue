<script setup lang="ts">
  import { onBeforeUnmount, onMounted, ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ words?: string[]; class?: string }>(), { words: () => ['design', 'motion', 'colour', 'type'], class: '' });
  const idx = ref(0); let timer: ReturnType<typeof setInterval> | null = null;
  onMounted(() => { timer = setInterval(() => { idx.value = (idx.value + 1) % props.words.length; }, 1800); });

  onBeforeUnmount(() => { if (timer) clearInterval(timer); });
</script>

<template>
  <span :class="cn('inline-flex items-baseline gap-3 font-bold', props.class)">Flip to <span class="flip-wrap inline-block overflow-hidden"><span :key="idx" class="flip-word inline-block text-sky-400">{{ props.words[idx] }}</span></span></span>
</template>

<style scoped>
.flip-wrap { perspective: 400px; }
.flip-word { animation: flip-in 0.7s ease both; transform-origin: center; }
@keyframes flip-in { from { transform: rotateX(-90deg); opacity: 0; } to { transform: rotateX(0deg); opacity: 1; } }
</style>
