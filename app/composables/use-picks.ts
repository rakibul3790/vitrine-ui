import { useClipboard, useLocalStorage } from '@vueuse/core';
import type { CatalogItem } from './use-catalog';

// Picked component numbers, kept in this browser only.
const picks = useLocalStorage<number[]>('myui:picks', []);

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

  /** The prompt for every pick, with any settings tuned on their pages. */
  function prompt() {
    return buildPrompt(items.value, { usage: tunedCode.value });
  }

  async function copyAll() {
    return copy(await prompt());
  }

  return { picks, items, has, toggle, remove, clear, copyAll, copied, prompt };
}
