<script setup lang="ts">
  import { onKeyStroke, useClipboard, watchDebounced } from '@vueuse/core';
  import type { ComponentPublicInstance } from 'vue';

  const route = useRoute();
  const router = useRouter();
  const { items, byId, category } = useCatalog();
  const { has, toggle } = usePicks();

  const item = computed(() => byId(Number(route.params.id)));
  const cat = computed(() => (item.value ? category(item.value.category) : undefined));
  const ready = computed(() => item.value?.status === 'ready');
  const picked = computed(() => (item.value ? has(item.value.id) : false));

  useHead(() => ({
    title: item.value ? `${item.value.code} ${item.value.name} · Vitrine` : 'Not found · Vitrine',
  }));

  // Prev / next in number order.
  const index = computed(() => items.findIndex((c) => c.id === item.value?.id));
  const prev = computed(() => (index.value > 0 ? items[index.value - 1] : undefined));
  const next = computed(() =>
    index.value >= 0 && index.value < items.length - 1 ? items[index.value + 1] : undefined,
  );

  // Demo, in split mode: it fills the stage and shows its control pane.
  const demo = computed(() => (item.value && ready.value ? useDemoModule(item.value.slug) : null));
  provide('component-demo-code', ref(''));
  provide('component-demo-refreshable', ref(false));
  const replayKey = ref(0);
  // Live usage code, read from the demo as you change its control panel.
  const demoRef = ref<ComponentPublicInstance | null>(null);
  const { code: liveCode, changed: tuned, reset: resetTuned } = useLiveCode(item, demoRef);
  const expanded = ref(false);
  const scrollLock = useScrollLock(import.meta.client ? document.body : null);
  watch(expanded, (v) => (scrollLock.value = v));
  onBeforeUnmount(() => (scrollLock.value = false));

  // Docs: intro text and usage snippet.
  const intro = ref('');
  const usage = ref<{ lang: string; code: string } | null>(null);
  watch(
    item,
    async (c) => {
      intro.value = '';
      usage.value = null;
      expanded.value = false;
      if (!c) return;
      const md = await loadDocs(c.docs);
      intro.value = docsIntro(md);
      usage.value = docsSection(md, 'Usage');
    },
    { immediate: true },
  );

  // Code tab: one file at a time.
  const tab = ref<'live' | 'props' | 'source'>('live');
  const activeFile = ref('');
  const fileSource = ref('');
  watch(
    item,
    (c) => {
      activeFile.value = c?.entry ?? c?.files[0] ?? '';
      tab.value = c?.status === 'ready' || !c?.props.length ? 'live' : 'props';
    },
    { immediate: true },
  );
  watch(
    activeFile,
    async (f) => {
      fileSource.value = f ? await loadSource(f) : '';
    },
    { immediate: true },
  );
  const fileLang = computed(() => (activeFile.value.endsWith('.vue') ? 'vue' : 'typescript'));
  const shortName = (path: string) => path.split('/').slice(3).join('/');

  // A prompt for any AI chat. Tuned settings from the panel ride along.
  const { copy, copied } = useClipboard({ copiedDuring: 1600, legacy: true });
  const prompt = ref('');
  async function makePrompt() {
    const c = item.value;
    if (!c) return '';
    return buildPrompt([c], { usage: tuned.value && liveCode.value ? { [c.id]: liveCode.value } : undefined });
  }
  watchDebounced(
    () => [item.value?.id, tuned.value, liveCode.value],
    async () => (prompt.value = await makePrompt()),
    { debounce: 250, immediate: true },
  );
  async function copyPrompt() {
    copy(await makePrompt());
  }
  // Code tab: live code when it can be read, otherwise the docs example.
  const shownCode = computed(() => liveCode.value ?? usage.value?.code ?? '');
  const install = computed(() =>
    item.value?.dependencies.length ? `npm install ${item.value.dependencies.join(' ')}` : '',
  );

  function back() {
    if (window.history.state?.back) router.back();
    else router.push('/');
  }

  onKeyStroke('ArrowLeft', (e) => {
    if ((e.target as HTMLElement)?.closest('input, textarea, .tp-dfwv')) return;
    if (prev.value) router.push(`/c/${prev.value.id}`);
  });
  onKeyStroke('ArrowRight', (e) => {
    if ((e.target as HTMLElement)?.closest('input, textarea, .tp-dfwv')) return;
    if (next.value) router.push(`/c/${next.value.id}`);
  });
  onKeyStroke('Escape', () => {
    if (expanded.value) expanded.value = false;
  });
</script>

<template>
  <div v-if="item" class="px-5 pt-5 pb-36 sm:px-8">
    <!-- Top bar -->
    <div class="mb-4 flex flex-wrap items-center gap-2">
      <button
        type="button"
        class="flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-sm text-muted-foreground transition hover:text-foreground"
        @click="back"
      >
        <Icon name="lucide:arrow-left" class="size-4" />
        Showroom
      </button>
      <NuxtLink
        v-if="cat"
        :to="{ path: '/', query: { cat: cat.slug } }"
        class="hidden items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground sm:flex"
      >
        <Icon name="lucide:chevron-right" class="size-3.5 opacity-50" />
        <Icon :name="cat.icon" class="size-3.5" />
        {{ cat.name }}
      </NuxtLink>

      <div class="ml-auto flex items-center gap-1.5">
        <NuxtLink
          v-if="prev"
          :to="`/c/${prev.id}`"
          class="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:text-foreground"
          :aria-label="`Previous: ${prev.code} ${prev.name}`"
          :title="`${prev.code} ${prev.name}`"
        >
          <Icon name="lucide:chevron-left" class="size-4" />
        </NuxtLink>
        <NuxtLink
          v-if="next"
          :to="`/c/${next.id}`"
          class="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:text-foreground"
          :aria-label="`Next: ${next.code} ${next.name}`"
          :title="`${next.code} ${next.name}`"
        >
          <Icon name="lucide:chevron-right" class="size-4" />
        </NuxtLink>
        <button
          type="button"
          :class="[
            'flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm transition',
            picked
              ? 'border-transparent bg-brand-soft text-brand'
              : 'border-border text-muted-foreground hover:text-foreground',
          ]"
          :aria-pressed="picked"
          @click="toggle(item.id)"
        >
          <Icon :name="picked ? 'lucide:bookmark-check' : 'lucide:bookmark-plus'" class="size-4" />
          {{ picked ? 'Kept' : 'Keep' }}
        </button>
        <button
          type="button"
          class="flex h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-medium text-background transition hover:opacity-90 active:scale-[0.98]"
          title="Copies a prompt for ChatGPT, Claude, Gemini or any other AI"
          @click="copyPrompt"
        >
          <Icon :name="copied ? 'lucide:check' : 'lucide:copy'" class="size-4" />
          {{ copied ? 'Copied' : 'Copy prompt' }}
        </button>
      </div>
    </div>

    <!-- Stage (moved to <body> in full screen so no ancestor can clip it) -->
    <div v-if="expanded" class="h-[clamp(420px,66vh,760px)] rounded-[18px] border border-dashed border-border"></div>
    <Teleport to="body" :disabled="!expanded">
    <div
      :class="[
        'group/stage overflow-hidden border border-border bg-stage',
        expanded ? 'fixed inset-0 z-[80] rounded-none border-0' : 'relative h-[clamp(420px,66vh,760px)] rounded-[18px]',
      ]"
    >
      <template v-if="ready && demo">
        <div :key="`${item.id}-${replayKey}`" class="absolute inset-0 overflow-auto">
          <component :is="demo" ref="demoRef" />
        </div>
      </template>
      <div v-else class="hatch absolute inset-0 grid place-items-center">
        <div class="flex max-w-sm flex-col items-center gap-4 px-6 text-center">
          <span class="font-serif text-[10rem] leading-none text-foreground/15">
            {{ item.code.slice(1) }}
          </span>
          <p class="text-sm text-muted-foreground">
            The live preview arrives in a later batch. Props, source code and the
            AI prompt below already work.
          </p>
        </div>
      </div>

      <div class="absolute bottom-3 left-3 z-20 flex gap-1.5">
        <button
          v-if="ready"
          type="button"
          class="grid size-9 place-items-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur-md transition hover:bg-black/70"
          aria-label="Replay"
          title="Replay"
          @click="replayKey++"
        >
          <Icon name="lucide:rotate-ccw" class="size-4" />
        </button>
        <button
          type="button"
          class="grid size-9 place-items-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur-md transition hover:bg-black/70"
          :aria-label="expanded ? 'Exit full screen' : 'Full screen'"
          :title="expanded ? 'Exit full screen (Esc)' : 'Full screen'"
          @click="expanded = !expanded"
        >
          <Icon :name="expanded ? 'lucide:minimize-2' : 'lucide:maximize-2'" class="size-4" />
        </button>
      </div>
    </div>
    </Teleport>

    <!-- Details -->
    <div class="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-2">
          <span class="label rounded-full border border-foreground/80 px-2.5 py-1 text-foreground">
            No. {{ item.code.slice(1) }}
          </span>
          <NuxtLink
            v-if="cat"
            :to="{ path: '/', query: { cat: cat.slug } }"
            class="label rounded-full border border-border px-2.5 py-1 text-muted-foreground transition hover:text-foreground"
          >
            {{ cat.name }}
          </NuxtLink>
          <span
            v-if="ready"
            class="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
          >
            <span class="size-1.5 rounded-full bg-brand"></span> Live
          </span>
          <span
            v-for="t in item.tags"
            :key="t"
            class="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
          >
            {{ t }}
          </span>
        </div>
        <h1 class="mt-4 font-serif text-5xl leading-[0.95] tracking-[-0.02em] sm:text-6xl">
          {{ item.name }}
        </h1>
        <p class="mt-3 max-w-3xl text-base text-muted-foreground sm:text-lg">
          {{ intro || item.description }}
        </p>

        <!-- Tabs -->
        <div class="mt-8 flex gap-1 border-b border-border" role="tablist">
          <button
            v-for="t in [
              { key: 'live', label: 'Code' },
              { key: 'props', label: `Props${item.props.length ? ` (${item.props.length})` : ''}` },
              { key: 'source', label: 'Source files' },
            ] as const"
            :key="t.key"
            type="button"
            role="tab"
            :aria-selected="tab === t.key"
            :class="[
              '-mb-px border-b-2 px-3 py-2 text-sm transition',
              tab === t.key
                ? 'border-foreground text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground',
            ]"
            @click="tab = t.key"
          >
            {{ t.label }}
          </button>
        </div>

        <div class="pt-5">
          <!-- Props -->
          <div v-if="tab === 'props'">
            <div v-if="item.props.length" class="overflow-x-auto rounded-xl border border-border/70">
              <table class="w-full min-w-[640px] text-left text-sm">
                <thead class="bg-muted/40 text-xs text-muted-foreground">
                  <tr>
                    <th class="px-4 py-2.5 font-medium">Prop</th>
                    <th class="px-4 py-2.5 font-medium">Type</th>
                    <th class="px-4 py-2.5 font-medium">Default</th>
                    <th class="px-4 py-2.5 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="p in item.props" :key="p.name" class="border-t border-border/60 align-top">
                    <td class="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap text-brand">{{ p.name }}</td>
                    <td class="px-4 py-2.5 font-mono text-[12px] text-muted-foreground">{{ p.type }}</td>
                    <td class="px-4 py-2.5 font-mono text-[12px] whitespace-nowrap">{{ p.default }}</td>
                    <td class="px-4 py-2.5 text-muted-foreground">{{ p.description }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p v-else class="text-sm text-muted-foreground">This component takes no props.</p>
          </div>

          <!-- Live code -->
          <div v-else-if="tab === 'live'" class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="flex items-center gap-2 text-sm text-muted-foreground">
                <template v-if="liveCode">
                  <span class="relative flex size-2">
                    <span class="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-50"></span>
                    <span class="relative inline-flex size-2 rounded-full bg-brand"></span>
                  </span>
                  <span v-if="tuned" class="text-foreground">Updated from your panel settings</span>
                  <span v-else>Live: change the panel on the stage and this code follows.</span>
                </template>
                <template v-else-if="ready">Reading the live demo…</template>
                <template v-else>Example from the docs. Live code arrives with the live preview.</template>
              </p>
              <button
                v-if="tuned"
                type="button"
                class="label rounded-full border border-border px-2.5 py-1 text-muted-foreground transition hover:text-foreground"
                @click="replayKey++; resetTuned()"
              >
                Reset settings
              </button>
            </div>
            <CodeBlock v-if="shownCode" :code="shownCode" lang="vue" />
            <p class="text-sm text-muted-foreground">
              Full notes live in <code class="font-mono text-foreground">{{ item.docs }}</code>.
            </p>
          </div>

          <!-- Source -->
          <div v-else class="space-y-3">
            <div class="hide-scrollbar flex gap-1.5 overflow-x-auto">
              <button
                v-for="f in item.files"
                :key="f"
                type="button"
                :class="[
                  'shrink-0 rounded-lg border px-2.5 py-1 font-mono text-xs transition',
                  activeFile === f
                    ? 'border-foreground/40 bg-muted text-foreground'
                    : 'border-border text-muted-foreground hover:text-foreground',
                ]"
                @click="activeFile = f"
              >
                {{ shortName(f) }}
              </button>
            </div>
            <CodeBlock v-if="fileSource" :code="fileSource" :lang="fileLang" max-height="40rem" />
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <aside class="space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div class="rounded-2xl border border-brand-line bg-brand-soft p-5">
          <p class="flex items-center gap-2 text-sm font-semibold">
            <Icon name="lucide:message-square-quote" class="size-4 text-brand" />
            Use with any AI
          </p>
          <p class="mt-2 text-sm text-muted-foreground">
            Paste this prompt into ChatGPT, Claude, Gemini or any other assistant.
            It links to the source and explains every step<template v-if="tuned">, with your panel settings</template>.
          </p>
          <pre class="no-scrollbar mt-3 max-h-52 overflow-auto rounded-xl border border-border bg-background p-3 font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap text-muted-foreground">{{ prompt }}</pre>
          <button
            type="button"
            class="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-foreground text-sm font-medium text-background transition hover:opacity-90 active:scale-[0.99]"
            @click="copyPrompt"
          >
            <Icon :name="copied ? 'lucide:check' : 'lucide:copy'" class="size-4" />
            {{ copied ? 'Copied' : 'Copy prompt' }}
          </button>
        </div>

        <div class="rounded-2xl border border-border/70 p-5 text-sm">
          <p class="font-semibold">Needs</p>
          <div class="mt-3 space-y-3">
            <div>
              <p class="text-xs text-muted-foreground">npm packages</p>
              <div class="mt-1.5 flex flex-wrap gap-1.5">
                <span v-for="d in item.dependencies" :key="d" class="rounded-md bg-muted px-2 py-0.5 font-mono text-xs">{{ d }}</span>
                <span v-if="!item.dependencies.length" class="text-xs text-muted-foreground">None</span>
              </div>
            </div>
            <div v-if="item.registryDependencies.length">
              <p class="text-xs text-muted-foreground">Other library parts</p>
              <div class="mt-1.5 flex flex-wrap gap-1.5">
                <span v-for="d in item.registryDependencies" :key="d" class="rounded-md bg-muted px-2 py-0.5 font-mono text-xs">{{ d }}</span>
              </div>
            </div>
            <div>
              <p class="text-xs text-muted-foreground">Files ({{ item.files.length }})</p>
              <ul class="mt-1.5 space-y-0.5 font-mono text-xs text-muted-foreground">
                <li v-for="f in item.files" :key="f" class="truncate" :title="f">{{ shortName(f) }}</li>
              </ul>
            </div>
            <div v-if="install">
              <p class="text-xs text-muted-foreground">Install</p>
              <code class="mt-1.5 block rounded-md bg-muted px-2 py-1.5 font-mono text-xs break-all">{{ install }}</code>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>

  <div v-else class="mx-auto grid max-w-xl place-items-center px-6 py-32 text-center">
    <p class="font-serif text-8xl text-foreground/20">404</p>
    <p class="mt-4 font-serif text-3xl">No exhibit with that number</p>
    <NuxtLink to="/" class="mt-6 rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background">
      Back to the showroom
    </NuxtLink>
  </div>
</template>
