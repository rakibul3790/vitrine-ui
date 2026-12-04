<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const digits = ref<string[]>(['', '', '', '', '', '']);
  const inputs = ref<HTMLInputElement[]>([]);
  function onInput(i: number, e: Event) { const v = (e.target as HTMLInputElement).value.replace(/\D/g, '').slice(-1); digits.value[i] = v; if (v && i < 5) inputs.value[i + 1]?.focus(); }
  function onKey(i: number, e: KeyboardEvent) { if (e.key === 'Backspace' && !digits.value[i] && i > 0) inputs.value[i - 1]?.focus(); }
  function setRef(i: number) { return (el: unknown) => { if (el instanceof HTMLInputElement) inputs.value[i] = el; }; }
</script>

<template>
  <div :class="cn('flex items-center gap-2', props.class)">
    <input v-for="(_, i) in digits" :key="i" :ref="setRef(i)" v-model="digits[i]" inputmode="numeric" maxlength="1" aria-label="Digit" class="size-11 rounded-lg border border-border bg-background text-center text-lg font-bold outline-none focus:border-sky-400" @input="onInput(i, $event)" @keydown="onKey(i, $event)" />
    <p class="ml-2 text-xs text-muted-foreground">Code: {{ digits.join('') || '------' }}</p>
  </div>
</template>
