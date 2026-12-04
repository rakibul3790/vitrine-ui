<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const tabs = [{ k: 'Overview', body: 'Everything at a glance: totals, trends and the next step.' }, { k: 'Details', body: 'The fine print — every row, every number, every note.' }, { k: 'Settings', body: 'Tune it to your taste: theme, density and defaults.' }];
  const active = ref(0);
</script>

<template>
  <div :class="cn('w-full max-w-md', props.class)">
    <div class="flex gap-2">
      <button v-for="(t, i) in tabs" :key="t.k" class="rounded-lg border px-4 py-2 text-sm font-medium" :class="active === i ? 'border-sky-400 bg-sky-400/10 text-sky-400' : 'border-border text-muted-foreground'" @click="active = i">{{ t.k }}</button>
    </div>
    <div class="mt-3 rounded-xl border border-border bg-muted/40 p-4 text-sm" style="perspective: 600px;">
      <p :key="active" class="rotating-tab inline-block">{{ tabs[active].body }}</p>
    </div>
  </div>
</template>

<style scoped>
.rotating-tab { animation: tab-flip 0.5s ease both; }
@keyframes tab-flip { from { transform: rotateX(-70deg); opacity: 0; } to { transform: rotateX(0deg); opacity: 1; } }
</style>
