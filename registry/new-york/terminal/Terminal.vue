<script setup lang="ts">
  import { onBeforeUnmount, onMounted, ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const lines = ['$ npm install vitrine', '✓ installed 42 components', '$ npm run dev', '➜ Local: http://localhost:3000'];
  const shown = ref<string[]>([]); let timer: ReturnType<typeof setInterval> | null = null;
  onMounted(() => { let i = 0; timer = setInterval(() => { shown.value = lines.slice(0, i + 1); i = (i + 1) % (lines.length + 2); if (i === 0) shown.value = []; }, 700); });

  onBeforeUnmount(() => { if (timer) clearInterval(timer); });
</script>

<template>
  <div :class="cn('w-full max-w-lg overflow-hidden rounded-xl border border-border bg-zinc-950 font-mono text-sm text-zinc-200 shadow-xl', props.class)">
    <div class="flex items-center gap-2 border-b border-zinc-800 px-3 py-2"><span class="size-3 rounded-full bg-red-400" /><span class="size-3 rounded-full bg-yellow-400" /><span class="size-3 rounded-full bg-green-400" /><span class="ml-2 text-xs text-zinc-500">zsh — vitrine</span></div>
    <div class="min-h-32 p-4"><p v-for="(l, i) in shown" :key="i" class="leading-6">{{ l }}</p><span class="animate-pulse text-emerald-400">▊</span></div>
  </div>
</template>
