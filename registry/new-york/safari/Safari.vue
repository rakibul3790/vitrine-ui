<script setup lang="ts">
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ url?: string; class?: string }>(), { url: 'vitrine.app', class: '' });
</script>

<template>
  <div :class="cn('w-full max-w-xl overflow-hidden rounded-xl border border-border bg-background shadow-xl', props.class)">
    <div class="flex items-center gap-2 border-b border-border bg-muted/50 px-3 py-2">
      <span class="size-3 rounded-full bg-red-400" /><span class="size-3 rounded-full bg-yellow-400" /><span class="size-3 rounded-full bg-green-400" />
      <span class="ml-2 flex-1 truncate rounded-md bg-background px-3 py-1 text-xs text-muted-foreground">🔒 {{ props.url }}</span>
    </div>
    <div class="flex h-44 flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-400/20 via-violet-500/20 to-pink-400/20">
      <p class="text-2xl font-black">Hello, website</p><p class="text-sm text-muted-foreground">Your site, inside a Safari window.</p>
    </div>
  </div>
</template>
