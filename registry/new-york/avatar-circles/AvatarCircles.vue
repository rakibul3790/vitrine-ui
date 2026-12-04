<script setup lang="ts">
  import { computed } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ names?: string[]; class?: string }>(), { names: () => ['AK', 'JM', 'RS', 'TP', 'LN'], class: '' });
  const colors = ['#f472b6', '#22d3ee', '#a78bfa', '#facc15', '#34d399'];
  const shown = computed(() => props.names.slice(0, 4));
  const extra = computed(() => Math.max(0, props.names.length - 4));
</script>

<template>
  <div :class="cn('flex items-center', props.class)">
    <span v-for="(n, i) in shown" :key="n" :style="{ backgroundColor: colors[i % colors.length], zIndex: 10 - i }" class="-ml-2 grid size-10 place-items-center rounded-full border-2 border-background text-xs font-bold text-white first:ml-0">{{ n }}</span>
    <span v-if="extra" class="-ml-2 grid size-10 place-items-center rounded-full border-2 border-background bg-muted text-xs font-bold">+{{ extra }}</span>
  </div>
</template>
