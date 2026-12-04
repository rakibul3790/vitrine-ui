import { useLocalStorage, useMediaQuery } from '@vueuse/core';

// Shared UI state: the side menu, its open sections, and the search palette.
// The menu starts closed on every visit so the home page comes first; the
// open sections are remembered per browser.
const sidebarPref = ref(false);
const expanded = useLocalStorage<string[]>('vitrine:sections', []);
const paletteOpen = ref(false);
const mobileMenu = ref(false);
// The header slims down and lines up with the showroom once you scroll past the hero.
const headerCompact = ref(false);

export function useUi() {
  const wide = useMediaQuery('(min-width: 1024px)');

  // Desktop: a docked column. Narrow screens: a drawer. Both open on demand.
  const sidebarOpen = computed(() => (wide.value ? sidebarPref.value : mobileMenu.value));

  function toggleSidebar() {
    if (wide.value) sidebarPref.value = !sidebarPref.value;
    else mobileMenu.value = !mobileMenu.value;
  }

  function closeSidebar() {
    if (wide.value) sidebarPref.value = false;
    else mobileMenu.value = false;
  }

  function closeDrawer() {
    if (!wide.value) mobileMenu.value = false;
  }

  function isExpanded(slug: string) {
    return expanded.value.includes(slug);
  }

  function toggleSection(slug: string) {
    expanded.value = isExpanded(slug)
      ? expanded.value.filter((s) => s !== slug)
      : [...expanded.value, slug];
  }

  function expandSection(slug: string) {
    if (!isExpanded(slug)) expanded.value = [...expanded.value, slug];
  }

  function collapseAll() {
    expanded.value = [];
  }

  return {
    wide,
    sidebarOpen,
    toggleSidebar,
    closeSidebar,
    closeDrawer,
    isExpanded,
    toggleSection,
    expandSection,
    collapseAll,
    expanded,
    paletteOpen,
    headerCompact,
  };
}
