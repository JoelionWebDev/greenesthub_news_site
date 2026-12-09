// scripts/build-blog-index.js
//
// Build-time index for the client-side /blog listing: reads every
// content/posts/*.md|*.mdx frontmatter field the listing needs and writes
// one static JSON file to public/blog-posts.json.
//
// Runs automatically before `next build` via the `prebuild` npm script,
// so the index is always current on every deploy. The file is generated,
// never committed — do not add it to a push list.
//
// Field extraction mirrors src/lib/posts.ts readPostFile (same required
// fields, same YAML-Date handling, same sort: date desc, slug asc on
// ties), so the client-side list orders exactly like the server list did.
//
// Why a separate file: the full index is hundreds of KB for 600+ posts.
// That must not travel inside the /blog HTML. As its own static file it
// is served from the CDN and fetched once by BlogListClient.
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const POSTS_DIR = path.join(__dirname, '..', 'content', 'posts');
const OUT = path.join(__dirname, '..', 'public', 'blog-posts.json');

function readPostFile(fileName) {
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), 'utf8');
  const { data } = matter(raw);
  const fileSlug = fileName.replace(/\.mdx?$/, '');
  const slug = typeof data.slug === 'string' && data.slug ? data.slug : fileSlug;
  if (typeof data.title !== 'string' || !data.title) return null;
  if (typeof data.category !== 'string' || !data.category) return null;
  // Frontmatter dates are written unquoted, so YAML parses them into Date
  // objects, not strings — accept both (same as lib/posts.ts).
  const dateValue = data.date;
  const date =
    typeof dateValue === 'string'
      ? dateValue
      : dateValue instanceof Date && !Number.isNaN(dateValue.getTime())
        ? dateValue.toISOString().slice(0, 10)
        : '2026-11-14';
  return {
    title: data.title,
    slug,
    category: data.category,
    excerpt: typeof data.excerpt === 'string' ? data.excerpt : '',
    coverImage: typeof data.coverImage === 'string' ? data.coverImage : '/images/hero-lion.jpg',
    date,
    author: typeof data.author === 'string' ? data.author : 'Greennest Hub',
    fileSlug,
  };
}

const files = fs.existsSync(POSTS_DIR)
  ? fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
  : [];

const posts = files
  .map(readPostFile)
  .filter((p) => p !== null)
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));

fs.writeFileSync(OUT, JSON.stringify(posts));
console.log(`blog index: ${posts.length} posts -> public/blog-posts.json`);
