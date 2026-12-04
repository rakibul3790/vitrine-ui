<script setup lang="ts">
  const { catalog } = useCatalog();
  const links = useAppConfig().vitrine;
  const year = new Date().getFullYear();

  const elsewhere = computed(() =>
    [
      { label: 'GitHub repository', href: links.github, icon: 'simple-icons:github' },
      { label: 'Portfolio', href: links.portfolio, icon: 'lucide:globe' },
    ].filter((l) => l.href),
  );
</script>

<template>
  <footer class="border-t border-border">
    <div class="mx-auto max-w-[1400px] px-5 pt-14 pb-32 sm:px-8">
      <div v-reveal class="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_1fr_1fr]">
        <div>
          <VitrineLogo />
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A personal cabinet of {{ catalog.total }} animated interface components,
            each catalogued under a number that never changes.
          </p>
        </div>

        <nav aria-label="Library">
          <p class="label text-muted-foreground">Library</p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li><NuxtLink to="/#showroom" class="text-foreground/80 transition hover:text-foreground">Showroom</NuxtLink></li>
            <li><NuxtLink :to="{ path: '/', query: { live: '1' }, hash: '#showroom' }" class="text-foreground/80 transition hover:text-foreground">Live previews</NuxtLink></li>
            <li><NuxtLink to="/picks" class="text-foreground/80 transition hover:text-foreground">Your picks</NuxtLink></li>
          </ul>
        </nav>

        <nav aria-label="Elsewhere">
          <p class="label text-muted-foreground">Elsewhere</p>
          <ul class="mt-4 space-y-2.5 text-sm">
            <li v-for="l in elsewhere" :key="l.label">
              <a
                :href="l.href"
                target="_blank"
                rel="noopener"
                class="group inline-flex items-center gap-2 text-foreground/80 transition hover:text-foreground"
              >
                <Icon :name="l.icon" class="size-4 text-muted-foreground transition group-hover:text-foreground" />
                {{ l.label }}
                <Icon name="lucide:arrow-up-right" class="size-3 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} Vitrine</p>
        <p>
          Exhibits from
          <a
            href="https://github.com/vinayakkulkarni/nxui"
            target="_blank"
            rel="noopener"
            class="underline decoration-border underline-offset-4 hover:text-foreground"
          >nxui</a>
          by Vinayak Kulkarni, MIT licensed.
        </p>
      </div>
    </div>
  </footer>
</template>
