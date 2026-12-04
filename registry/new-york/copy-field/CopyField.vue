<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ value?: string; class?: string }>(), { value: 'npm install vitrine', class: '' });
  const copied = ref(false);
  async function copy() { try { await navigator.clipboard.writeText(props.value); } catch { /* clipboard unavailable in some contexts */ } copied.value = true; setTimeout(() => { copied.value = false; }, 1600); }
</script>

<template>
  <div :class="cn('flex w-full max-w-md items-center gap-2 rounded-lg border border-border bg-muted/40 p-2 font-mono text-sm', props.class)">
    <code class="min-w-0 flex-1 truncate">{{ props.value }}</code>
    <button class="shrink-0 rounded-md bg-foreground px-3 py-1.5 text-xs font-semibold text-background" @click="copy">{{ copied ? '✓ Copied' : 'Copy' }}</button>
  </div>
</template>
