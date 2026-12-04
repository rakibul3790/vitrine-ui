<script setup lang="ts">
  import { useClipboard } from '@vueuse/core';

  const props = withDefaults(
    defineProps<{ code: string; lang?: string; maxHeight?: string }>(),
    { lang: 'vue', maxHeight: '32rem' },
  );

  const code = computed(() => props.code);
  const lang = computed(() => props.lang);
  const { highlightedHtml } = useShiki(code, lang);
  const { copy, copied } = useClipboard({ copiedDuring: 1500, legacy: true });
</script>

<template>
  <div class="group relative overflow-hidden rounded-xl border border-border/70 bg-muted/30">
    <button
      type="button"
      class="absolute top-2 right-2 z-10 flex h-8 items-center gap-1.5 rounded-lg border border-border bg-background/80 px-2.5 text-xs text-muted-foreground backdrop-blur transition hover:text-foreground"
      @click="copy(code)"
    >
      <Icon :name="copied ? 'lucide:check' : 'lucide:copy'" class="size-3.5" />
      {{ copied ? 'Copied' : 'Copy' }}
    </button>
    <!-- eslint-disable-next-line vue/no-v-html -- Shiki output of our own source files -->
    <div
      v-if="highlightedHtml"
      class="overflow-auto text-[13px] leading-relaxed [&_code]:font-mono [&_pre]:m-0 [&_pre]:bg-transparent! [&_pre]:p-4"
      :style="{ maxHeight }"
      v-html="highlightedHtml"
    ></div>
    <pre
      v-else
      class="overflow-auto p-4 font-mono text-[13px] leading-relaxed"
      :style="{ maxHeight }"
    >{{ code }}</pre>
  </div>
</template>
