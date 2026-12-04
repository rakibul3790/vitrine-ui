<script setup lang="ts">
  import { watchDebounced } from '@vueuse/core';

  const { items, remove, clear, copyAll, copied, prompt: makePrompt } = usePicks();
  const { category } = useCatalog();
  const prompt = ref('');
  watchDebounced(
    () => [items.value.map((c) => c.id).join(), JSON.stringify(tunedCode.value)],
    async () => (prompt.value = await makePrompt()),
    { debounce: 150, immediate: true },
  );

  useHead({ title: 'Your picks · Vitrine' });
</script>

<template>
  <div class="mx-auto max-w-[1100px] px-4 pt-12 pb-32 sm:px-6">
    <p class="label text-muted-foreground">Saved in this browser</p>
    <h1 class="mt-3 font-serif text-6xl leading-none tracking-[-0.02em]">
      Your <em class="text-brand">picks</em>
    </h1>

    <template v-if="items.length">
      <div class="mt-8 rounded-2xl border border-brand-line bg-brand-soft p-5">
        <p class="flex items-center gap-2 text-sm font-semibold">
          <Icon name="lucide:message-square-quote" class="size-4 text-brand" />
          Hand these to any AI
        </p>
        <p class="mt-2 text-sm text-muted-foreground">
          One prompt for ChatGPT, Claude, Gemini or any other assistant. It names each
          component by number, links to its source and explains every step.
        </p>
        <pre class="mt-3 max-h-80 overflow-auto rounded-xl border border-border bg-background p-3 font-mono text-[12px] leading-relaxed whitespace-pre-wrap text-muted-foreground">{{ prompt }}</pre>
        <div class="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            class="flex h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-medium text-background transition hover:opacity-90"
            @click="copyAll()"
          >
            <Icon :name="copied ? 'lucide:check' : 'lucide:copy'" class="size-4" />
            {{ copied ? 'Copied' : 'Copy prompt' }}
          </button>
          <button
            type="button"
            class="h-9 rounded-full border border-border px-4 text-sm text-muted-foreground transition hover:text-destructive"
            @click="clear"
          >
            Clear all
          </button>
        </div>
      </div>

      <ul class="mt-8 divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70">
        <li v-for="c in items" :key="c.id" class="flex items-center gap-4 px-4 py-3 transition hover:bg-muted/40">
          <span class="w-14 font-mono text-xs text-muted-foreground">No. {{ c.code.slice(1) }}</span>
          <NuxtLink :to="`/c/${c.id}`" class="min-w-0 flex-1">
            <p class="truncate font-medium">{{ c.name }}</p>
            <p class="truncate text-xs text-muted-foreground">
              {{ category(c.category)?.name }} · {{ c.description }}
            </p>
          </NuxtLink>
          <button
            type="button"
            class="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            :aria-label="`Remove ${c.code}`"
            @click="remove(c.id)"
          >
            <Icon name="lucide:x" class="size-4" />
          </button>
        </li>
      </ul>
    </template>

    <div v-else class="mt-10 grid place-items-center rounded-2xl border border-dashed border-border py-20 text-center">
      <Icon name="lucide:bookmark" class="mb-3 size-8 text-muted-foreground" />
      <p class="font-serif text-3xl">Start your first collection</p>
      <p class="mt-1 max-w-sm text-sm text-muted-foreground">
        Press Keep on any card in the showroom. Your picks gather here and in the dock, ready to copy as one prompt for any AI.
      </p>
      <NuxtLink to="/" class="mt-6 rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background">
        Browse the showroom
      </NuxtLink>
    </div>
  </div>
</template>
