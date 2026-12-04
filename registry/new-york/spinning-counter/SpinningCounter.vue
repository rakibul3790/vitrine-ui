<script setup lang="ts">
  import { onMounted, ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ value?: number; class?: string }>(), { value: 2026, class: '' });
  const shown = ref('0000');
  onMounted(() => { const target = String(props.value); let step = 0; const timer = setInterval(() => { step++; shown.value = target.split('').map((d, i) => (i < step ? d : String(Math.floor(Math.random() * 10)))).join(''); if (step >= target.length) { shown.value = target; clearInterval(timer); } }, 160); });
</script>

<template>
  <span :class="cn('inline-block font-mono text-5xl font-black tracking-widest tabular-nums', props.class)">{{ shown }}</span>
</template>
