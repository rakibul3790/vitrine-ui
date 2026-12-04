import { useClipboard, useLocalStorage } from '@vueuse/core';
import type { CatalogItem } from './use-catalog';

// Picked component numbers, kept in this browser only.
const picks = useLocalStorage<number[]>('myui:picks', []);

/** The text pasted into a chat with Claude to use these components. */
export function claudePrompt(items: Pick<CatalogItem, 'code' | 'slug'>[]): string {
  if (!items.length) return '';
  const list = items.map((c) => `${c.code} (${c.slug})`).join(', ');
  return items.length === 1
    ? `Use component ${list} from my Vitrine library.`
    : `Use components ${list} from my Vitrine library.`;
}

export function usePicks() {
  const { byId } = useCatalog();
  const { copy, copied } = useClipboard({ copiedDuring: 1600, legacy: true });

  const items = computed(() =>
    picks.value.map((id) => byId(id)).filter((c): c is CatalogItem => Boolean(c)),
  );

  function has(id: number) {
    return picks.value.includes(id);
  }

  function toggle(id: number) {
    picks.value = has(id) ? picks.value.filter((x) => x !== id) : [...picks.value, id];
  }

  function remove(id: number) {
    picks.value = picks.value.filter((x) => x !== id);
  }

  function clear() {
    picks.value = [];
  }

  function copyAll() {
    return copy(claudePrompt(items.value));
  }

  return { picks, items, has, toggle, remove, clear, copyAll, copied };
}
