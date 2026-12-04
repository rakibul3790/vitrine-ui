import catalogJson from '~~/catalog.json';

export type CardSize = 'sm' | 'md' | 'lg' | 'wide';

export interface CatalogProp {
  name: string;
  type: string;
  default: string;
  description: string;
}

export interface CatalogItem {
  id: number;
  code: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  size: CardSize;
  status: 'ready' | 'soon';
  tags: string[];
  docs: string;
  demo: string | null;
  entry: string | null;
  files: string[];
  dependencies: string[];
  registryDependencies: string[];
  localDependencies: string[];
  props: CatalogProp[];
}

export interface CatalogCategory {
  slug: string;
  name: string;
  icon: string;
  size: CardSize;
  count: number;
}

interface Catalog {
  name: string;
  nextId: number;
  total: number;
  ready: number;
  categories: CatalogCategory[];
  components: CatalogItem[];
}

const catalog = catalogJson as Catalog;
const byId = new Map(catalog.components.map((c) => [c.id, c]));
const bySlug = new Map(catalog.components.map((c) => [c.slug, c]));
const categories = new Map(catalog.categories.map((c) => [c.slug, c]));

/** Parses "#142", "142" or "aurora" to a component. */
function find(query: string): CatalogItem | undefined {
  const q = query.trim().toLowerCase();
  const n = q.match(/^#?0*(\d+)$/);
  if (n) return byId.get(Number(n[1]));
  return bySlug.get(q);
}

function search(items: CatalogItem[], query: string): CatalogItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  const n = q.match(/^#?0*(\d+)$/);
  if (n) {
    const num = n[1];
    return items.filter((c) => String(c.id).startsWith(num));
  }
  const words = q.split(/\s+/);
  return items.filter((c) => {
    const hay = `${c.name} ${c.slug} ${c.category} ${c.tags.join(' ')} ${c.description}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}

export function useCatalog() {
  return {
    catalog,
    items: catalog.components,
    categories: catalog.categories,
    category: (slug: string) => categories.get(slug),
    byId: (id: number) => byId.get(id),
    find,
    search,
  };
}
