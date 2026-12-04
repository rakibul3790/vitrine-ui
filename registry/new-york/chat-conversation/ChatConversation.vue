<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const msgs = [
    { from: 'them', text: 'Hey! Did you see the new Vitrine components?' },
    { from: 'me', text: 'Yes — 42 new ones. The globe is my favourite.' },
    { from: 'them', text: 'Nice. Ship it! 🚀' },
  ];
</script>

<template>
  <div :class="cn('w-full max-w-md space-y-3 rounded-2xl border border-border bg-background p-4', props.class)">
    <div v-for="(m, i) in msgs" :key="i" :class="m.from === 'me' ? 'ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-sky-500 px-3 py-2 text-sm text-white' : 'w-fit max-w-[80%] rounded-2xl rounded-bl-sm bg-muted px-3 py-2 text-sm'">{{ m.text }}</div>
    <div class="flex w-fit items-center gap-1 rounded-2xl rounded-bl-sm bg-muted px-3 py-2.5"><span class="typing-dot size-1.5 rounded-full bg-muted-foreground" /><span class="typing-dot size-1.5 rounded-full bg-muted-foreground" style="animation-delay: 0.2s" /><span class="typing-dot size-1.5 rounded-full bg-muted-foreground" style="animation-delay: 0.4s" /></div>
  </div>
</template>

<style scoped>
.typing-dot { animation: typing-bounce 1.2s ease-in-out infinite; }
@keyframes typing-bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
</style>
