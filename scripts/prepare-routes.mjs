import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const siteOrigin = 'https://harrogateviolinlessons.co.uk';
const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(rootDir, 'dist');
const indexPath = join(distDir, 'index.html');

if (!existsSync(indexPath)) {
  throw new Error('dist/index.html not found. Run the build first.');
}

const defaultMeta = {
  title: 'Harrogate Violin Studio',
  description:
    'Private violin tuition in Harrogate and online for all ages and abilities, with Katherine Rosin. Teaching inspired by Suzuki and Kodály. Preparation for ABRSM and Trinity exams.',
  path: '/',
};

// Routes get their own pre-rendered folder on GitHub Pages (see dist/<route>/index.html).
// 404.html is the SPA fallback: it redirects any unknown path to /?redirect=<path>,
// which src/App.tsx resolves. Home is served at both / and /home/ (the sitemap lists /home/).
const routeMetas = [
  {
    ...defaultMeta,
    path: '/',
    outPaths: ['/', '/home/'],
  },
  {
    title: 'Teaching | Harrogate Violin Studio',
    description:
      'Violin lessons with Katherine Rosin: ABRSM and Trinity preparation, Suzuki and Kodály methods, lesson formats, and the free violin loan scheme.',
    dir: 'teaching',
    path: '/teaching/',
  },
  {
    title: 'Gallery | Harrogate Violin Studio',
    description:
      "See Katherine Rosin's violin studio in action — Instagram updates and ABRSM and Trinity board exam results.",
    dir: 'gallery',
    path: '/gallery/',
  },
  {
    title: 'Contact | Harrogate Violin Studio',
    description:
      'Get in touch with Katherine Rosin about violin lessons in Harrogate or online, or book a trial lesson today.',
    dir: 'contact',
    path: '/contact/',
  },
  {
    title: 'FAQ | Harrogate Violin Studio',
    description:
      'Answers to common questions about violin lessons with Katherine Rosin: scheduling, practice, instrument loans, beginners, and adult learners.',
    dir: 'faq',
    path: '/faq/',
  },
];

// index.html ships with a single occurrence of each SEO tag (home defaults).
// Vite's HTML minifier strips comments, so tags are located and replaced by tag name.
function withRouteMeta(html, meta) {
  const url = `${siteOrigin}${meta.path}`;
  const replacements = [
    [/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`],
    [/<meta name="description" content="[^"]*" ?\/?>/, `<meta name="description" content="${meta.description}" />`],
    [/<link rel="canonical" href="[^"]*" ?\/?>/, `<link rel="canonical" href="${url}" />`],
    [/<meta property="og:title" content="[^"]*" ?\/?>/, `<meta property="og:title" content="${meta.title}" />`],
    [/<meta property="og:description" content="[^"]*" ?\/?>/, `<meta property="og:description" content="${meta.description}" />`],
    [/<meta property="og:url" content="[^"]*" ?\/?>/, `<meta property="og:url" content="${url}" />`],
    [/<meta name="twitter:title" content="[^"]*" ?\/?>/, `<meta name="twitter:title" content="${meta.title}" />`],
    [/<meta name="twitter:description" content="[^"]*" ?\/?>/, `<meta name="twitter:description" content="${meta.description}" />`],
  ];

  let result = html;
  for (const [pattern, replacement] of replacements) {
    if (!pattern.test(result)) {
      throw new Error(`dist/index.html is missing expected meta tag: ${pattern}`);
    }
    result = result.replace(pattern, replacement);
  }
  return result;
}

for (const meta of routeMetas) {
  const routeHtml = withRouteMeta(readFileSync(indexPath, 'utf8'), meta);
  const targets = meta.outPaths ?? [`/${meta.dir}/`];
  for (const target of targets) {
    const routeDir = target === '/' ? distDir : join(distDir, target);
    mkdirSync(routeDir, { recursive: true });
    writeFileSync(join(routeDir, 'index.html'), routeHtml);
  }
}

console.log(`Prepared ${routeMetas.length} routes with per-route meta.`);
