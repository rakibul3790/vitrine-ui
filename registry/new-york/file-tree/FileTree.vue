<script setup lang="ts">
  import { ref } from 'vue';
  import { cn } from '~/lib/utils';
  const props = withDefaults(defineProps<{ class?: string }>(), { class: '' });
  const open = ref(new Set(['src', 'components']));
  const tree = [
    { name: 'src', children: [{ name: 'components', children: [{ name: 'Button.vue' }, { name: 'Card.vue' }] }, { name: 'App.vue' }, { name: 'main.ts' }] },
    { name: 'package.json' }, { name: 'README.md' },
  ] as { name: string; children?: typeof tree }[];
  function toggle(n: string) { const s = new Set(open.value); if (s.has(n)) s.delete(n); else s.add(n); open.value = s; }
</script>

<template>
  <div :class="cn('w-full max-w-xs rounded-xl border border-border bg-background p-3 font-mono text-sm', props.class)">
    <div v-for="node in tree" :key="node.name">
      <button v-if="node.children" class="flex w-full items-center gap-1.5 rounded px-1 py-1 text-left hover:bg-muted" @click="toggle(node.name)">{{ open.has(node.name) ? '▾' : '▸' }} 📁 {{ node.name }}</button>
      <p v-else class="px-1 py-1 pl-6 text-muted-foreground">📄 {{ node.name }}</p>
      <div v-if="node.children && open.has(node.name)" class="ml-4 border-l border-border pl-2">
        <template v-for="child in node.children" :key="child.name">
          <button v-if="child.children" class="flex w-full items-center gap-1.5 rounded px-1 py-1 text-left hover:bg-muted" @click="toggle(child.name)">{{ open.has(child.name) ? '▾' : '▸' }} 📁 {{ child.name }}</button>
          <p v-else class="px-1 py-1 pl-6 text-muted-foreground">📄 {{ child.name }}</p>
          <div v-if="child.children && open.has(child.name)" class="ml-4 border-l border-border pl-2">
            <p v-for="leaf in child.children" :key="leaf.name" class="px-1 py-1 pl-6 text-muted-foreground">📄 {{ leaf.name }}</p>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
