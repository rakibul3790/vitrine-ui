<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ placeholder?: string; class?: string }>(), { placeholder: 'Search components…', class: '' });
  const q = ref('');
</script>

<template>
  <label :class="cn('rainbow-search block w-full max-w-md rounded-full p-[2px]', props.class)">
    <span class="flex items-center gap-2 rounded-full bg-background px-4 py-2.5"><span aria-hidden="true">🔍</span><input v-model="q" type="search" :placeholder="props.placeholder" class="w-full bg-transparent text-sm outline-none" /><span v-if="q" class="text-xs text-muted-foreground">{{ q.length }} chars</span></span>
  </label>
</template>

<style scoped>
.rainbow-search { background: linear-gradient(90deg, #f472b6, #facc15, #34d399, #22d3ee, #a78bfa, #f472b6); background-size: 300% 100%; animation: rainbow-flow 5s linear infinite; }
@keyframes rainbow-flow { to { background-position: 300% 0; } }
</style>
