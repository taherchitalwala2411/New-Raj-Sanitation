import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const distServerDir = path.resolve(rootDir, 'dist-server');
const templatePath = path.resolve(distDir, 'index.html');
const serverEntryPath = path.resolve(distServerDir, 'entry-server.js');
const DEFAULT_LOGO_PATH = '/assets/aistudio/New_Raj_Sanitation_Logo_ed5b97d1.jpg';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceMetaByName(html, name, content) {
  const regex = new RegExp(`<meta\\s+name="${name}"[\\s\\S]*?\\/?>`, 'i');
  const tag = `<meta name="${name}" content="${escapeHtml(content)}" />`;
  return regex.test(html) ? html.replace(regex, () => tag) : html.replace('</head>', () => `    ${tag}\n  </head>`);
}

function replaceMetaByProperty(html, property, content) {
  const regex = new RegExp(`<meta\\s+property="${property}"[\\s\\S]*?\\/?>`, 'i');
  const tag = `<meta property="${property}" content="${escapeHtml(content)}" />`;
  return regex.test(html) ? html.replace(regex, () => tag) : html.replace('</head>', () => `    ${tag}\n  </head>`);
}

function injectHeadMetadata(template, seo, origin) {
  const canonicalUrl = `${origin}${seo.path === '/' ? '/' : seo.path}`;
  const ogImage = `${origin}${seo.image ?? DEFAULT_LOGO_PATH}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(seo.title)}</title>`);
  html = replaceMetaByName(html, 'description', seo.description);
  html = replaceMetaByName(html, 'robots', seo.robots ?? 'index, follow');
  html = replaceMetaByProperty(html, 'og:type', seo.type ?? 'website');
  html = replaceMetaByProperty(html, 'og:site_name', 'New Raj Sanitation');
  html = replaceMetaByProperty(html, 'og:title', seo.title);
  html = replaceMetaByProperty(html, 'og:description', seo.description);
  html = replaceMetaByProperty(html, 'og:url', canonicalUrl);
  html = replaceMetaByProperty(html, 'og:image', ogImage);
  html = replaceMetaByName(html, 'twitter:card', 'summary_large_image');
  html = replaceMetaByName(html, 'twitter:title', seo.title);
  html = replaceMetaByName(html, 'twitter:description', seo.description);
  html = replaceMetaByName(html, 'twitter:image', ogImage);

  // Self-referencing canonical tag on indexable pages; removed on 404
  const canonicalRegex = /\s*<link\s+rel="canonical"[\s\S]*?\/?>/i;
  if (seo.noCanonical) {
    html = html.replace(canonicalRegex, '');
  } else {
    const canonicalTag = `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`;
    html = canonicalRegex.test(html)
      ? html.replace(canonicalRegex, () => `\n    ${canonicalTag}`)
      : html.replace('</head>', () => `    ${canonicalTag}\n  </head>`);
  }

  // Route-specific JSON-LD structured data; removed on 404
  const jsonLdRegex = /\s*<script\s+id="nrs-jsonld"[^>]*>[\s\S]*?<\/script>/i;
  if (seo.noCanonical || !seo.jsonLd) {
    html = html.replace(jsonLdRegex, '');
  } else {
    const safeJson = JSON.stringify(seo.jsonLd).replace(/<\/script>/gi, '<\\/script>');
    const scriptTag = `<script id="nrs-jsonld" type="application/ld+json">${safeJson}</script>`;
    html = jsonLdRegex.test(html)
      ? html.replace(jsonLdRegex, () => `\n    ${scriptTag}`)
      : html.replace('</head>', () => `    ${scriptTag}\n  </head>`);
  }

  return html;
}

async function run() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built template at ${templatePath}`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Missing SSR bundle at ${serverEntryPath}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const serverModule = await import(pathToFileURL(serverEntryPath).href);
  const { render, PRERENDER_ROUTES, SITE_URL } = serverModule;
  const origin = (process.env.SITE_URL || process.env.VITE_SITE_URL || SITE_URL).replace(/\/+$/, '');

  for (const route of PRERENDER_ROUTES) {
    const { html: appHtml, seo } = render(route);
    let pageHtml = injectHeadMetadata(template, seo, origin);
    pageHtml = pageHtml.replace(
      /<div id="root"><\/div>/i,
      () => `<div id="root">${appHtml}</div>`
    );

    const outPath =
      route === '/'
        ? path.resolve(distDir, 'index.html')
        : route === '/404'
          ? path.resolve(distDir, '404.html')
          : path.resolve(distDir, route.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`[prerender] ${route} -> ${path.relative(rootDir, outPath)}`);
  }

  fs.rmSync(distServerDir, { recursive: true, force: true });
  console.log(`[prerender] Done (${PRERENDER_ROUTES.length} routes).`);
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
