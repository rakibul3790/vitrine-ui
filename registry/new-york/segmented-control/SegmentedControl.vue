<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ options?: string[]; class?: string }>(), { options: () => ['Day', 'Week', 'Month'], class: '' });
  const active = ref(0);
</script>

<template>
  <div :class="cn('relative flex rounded-full border border-border bg-muted/50 p-1', props.class)">
    <span class="absolute top-1 bottom-1 rounded-full bg-background shadow transition-all duration-300" :style="{ left: `calc(${active * (100 / props.options.length)}% + 4px)`, width: `calc(${100 / props.options.length}% - 8px)` }" />
    <button v-for="(o, i) in props.options" :key="o" class="relative z-10 flex-1 rounded-full px-4 py-1.5 text-sm font-medium" :class="active === i ? 'text-foreground' : 'text-muted-foreground'" @click="active = i">{{ o }}</button>
  </div>
</template>
