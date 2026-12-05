// Eagerly import all MDX files from src/posts/
// Each module exports: { default: Component, frontmatter: { title, date, ... } }
const modules = import.meta.glob('../posts/*.mdx', { eager: true });

function formatDate(dateStr) {
  const date = new Date(dateStr);
  // Treat date-only strings as local time (avoid UTC shift)
  const adjusted = dateStr.length === 10
    ? new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
    : date;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  }).format(adjusted);
}

function readingTime(text = '') {
  const words = text.trim().split(/\s+/).length;
  const mins  = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}

export function getAllPosts() {
  return Object.entries(modules)
    .map(([path, mod]) => {
      const slug = path.replace('../posts/', '').replace('.mdx', '');
      const fm   = mod.frontmatter ?? {};
      return {
        slug,
        component:   mod.default,
        title:       fm.title       ?? 'Untitled',
        date:        fm.date        ?? '',
        description: fm.description ?? '',
        tags:        fm.tags        ?? [],
        readingTime: readingTime(mod.rawContent ?? ''),
        formattedDate: fm.date ? formatDate(fm.date) : '',
      };
    })
    .filter((p) => p.date) // skip drafts without a date
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPostBySlug(slug) {
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}
