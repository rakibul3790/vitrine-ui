import { useLocalStorage } from '@vueuse/core';
import type { ComponentInternalInstance, ComponentPublicInstance, Ref, VNode } from 'vue';
import type { CatalogItem } from './use-catalog';

// Live usage code for the component on the theater stage.
//
// Every demo renders the library component with props bound to its control
// panel. Instead of keeping a hand-written snippet per demo, we find that
// component in the rendered tree, read the props it actually received, drop
// the ones still at their default, and print a ready-to-paste snippet. Change
// a control and the code follows.

/** Snippets the user tuned with the panel, keyed by component id. */
export const tunedCode = useLocalStorage<Record<number, string>>('vitrine:tuned', {});

const hyphenate = (s: string) => s.replace(/\B([A-Z])/g, '-$1').toLowerCase();
const isIdent = (s: string) => /^[A-Za-z_$][\w$]*$/.test(s);

function isPlain(v: unknown): v is Record<string, unknown> {
  if (!v || typeof v !== 'object') return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

/** A value as a JS expression, or null when it cannot be written out. */
function toJs(v: unknown, depth = 0): string | null {
  if (depth > 4) return null;
  if (v === null) return 'null';
  if (typeof v === 'string') return `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
  if (typeof v === 'number') return Number.isFinite(v) ? String(Math.round(v * 1000) / 1000) : null;
  if (typeof v === 'boolean') return String(v);
  if (Array.isArray(v)) {
    if (v.length > 40) return null;
    const parts = v.map((x) => toJs(x, depth + 1));
    return parts.includes(null) ? null : `[${parts.join(', ')}]`;
  }
  if (isPlain(v)) {
    const parts: string[] = [];
    for (const [k, x] of Object.entries(v)) {
      const js = toJs(x, depth + 1);
      if (js === null) return null;
      parts.push(`${isIdent(k) ? k : `'${k}'`}: ${js}`);
    }
    return parts.length ? `{ ${parts.join(', ')} }` : '{}';
  }
  return null;
}

function attr(name: string, value: unknown): string | null {
  const key = hyphenate(name);
  if (typeof value === 'string') {
    return value.includes('"') ? `:${key}="${toJs(value)!.replace(/"/g, '&quot;')}"` : `${key}="${value}"`;
  }
  if (value === true) return key;
  const js = toJs(value);
  return js === null ? null : `:${key}="${js.replace(/"/g, '&quot;')}"`;
}

function defaultOf(def: unknown): unknown {
  if (!def || typeof def !== 'object' || !('default' in def)) return undefined;
  const d = (def as { default: unknown; type?: unknown }).default;
  // Object/array defaults are factories; a Function-typed prop keeps its default as-is.
  return typeof d === 'function' && (def as { type?: unknown }).type !== Function ? (d as () => unknown)() : d;
}

const same = (a: unknown, b: unknown) => {
  if (a === b) return true;
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    return false;
  }
};

function componentName(type: unknown): string | undefined {
  const t = type as { __name?: string; name?: string } | undefined;
  return t?.__name ?? t?.name;
}

/** Depth-first search of the rendered tree for a component with this name. */
function findInstance(root: VNode | null | undefined, name: string): ComponentInternalInstance | null {
  if (!root) return null;
  const stack: VNode[] = [root];
  let guard = 0;
  while (stack.length && guard++ < 5000) {
    const node = stack.pop()!;
    if (node.component) {
      if (componentName(node.component.type) === name) return node.component;
      stack.push(node.component.subTree);
      continue;
    }
    if (Array.isArray(node.children)) {
      for (let i = node.children.length - 1; i >= 0; i--) {
        const child = node.children[i];
        if (child && typeof child === 'object') stack.push(child as VNode);
      }
    }
    // Suspense and Teleport keep their content in these slots.
    const extra = (node as unknown as { ssContent?: VNode }).ssContent;
    if (extra) stack.push(extra);
  }
  return null;
}

/** The snippet for the instance's current props, or null if it cannot be read. */
function snippetFor(item: CatalogItem, inst: ComponentInternalInstance): string {
  const name = componentName(inst.type)!;
  const defs = ((inst.type as { props?: Record<string, unknown> }).props ?? {}) as Record<string, unknown>;
  const lines: string[] = [];

  for (const [key, value] of Object.entries(inst.props)) {
    if (value === undefined || typeof value === 'function') continue;
    if (same(value, defaultOf(defs[key]))) continue;
    if (key === 'class' && !value) continue;
    const a = attr(key, value);
    if (a) lines.push(a);
  }
  const cls = inst.vnode.props?.class;
  if (typeof cls === 'string' && cls.trim() && !('class' in inst.props)) lines.push(`class="${cls.trim()}"`);

  const hasSlot = !!inst.vnode.children && typeof inst.vnode.children === 'object' && !Array.isArray(inst.vnode.children)
    && 'default' in (inst.vnode.children as object);

  const entry = item.entry ?? `registry/new-york/${item.slug}/${name}.vue`;
  const importPath = '~/' + entry.replace(/^registry\/new-york\//, 'components/ui/');
  const open = lines.length
    ? `  <${name}\n${lines.map((l) => `    ${l}`).join('\n')}\n  ${hasSlot ? '>' : '/>'}`
    : `  <${name}${hasSlot ? '>' : ' />'}`;
  const body = hasSlot ? `${open}\n    <!-- your content -->\n  </${name}>` : open;

  return `<script setup lang="ts">\n  import ${name} from '${importPath}';\n</script>\n\n<template>\n${body}\n</template>`;
}

/**
 * Follows the demo mounted in `demo` and returns its usage code. `null` while
 * nothing could be read (no demo, or the component was not found).
 */
export function useLiveCode(item: Ref<CatalogItem | undefined>, demo: Ref<ComponentPublicInstance | null>) {
  const code = ref<string | null>(null);
  const changed = ref(false);
  let first: string | null = null;
  let timer: ReturnType<typeof setInterval> | undefined;

  function read() {
    const c = item.value;
    const root = demo.value?.$;
    if (!c || !root) return;
    const name = (c.entry?.split('/').pop() ?? '').replace(/\.vue$/, '');
    const inst = name ? findInstance(root.subTree, name) : null;
    if (!inst) return;
    const next = snippetFor(c, inst);
    if (next === code.value) return;
    code.value = next;
    if (first === null) first = next;
    else if (next !== first) {
      changed.value = true;
      tunedCode.value = { ...tunedCode.value, [c.id]: next };
    }
  }

  // The demo always starts from its defaults, so earlier tuning of this
  // component no longer matches what is on screen; forget it.
  watch(
    () => item.value?.id,
    (id) => {
      code.value = null;
      changed.value = false;
      first = null;
      if (id !== undefined && tunedCode.value[id]) {
        const rest = { ...tunedCode.value };
        delete rest[id];
        tunedCode.value = rest;
      }
    },
    { immediate: true },
  );

  onMounted(() => {
    timer = setInterval(read, 350);
  });
  onBeforeUnmount(() => clearInterval(timer));

  function reset() {
    const c = item.value;
    if (!c) return;
    const rest = { ...tunedCode.value };
    delete rest[c.id];
    tunedCode.value = rest;
    changed.value = false;
  }

  return { code, changed, reset };
}
