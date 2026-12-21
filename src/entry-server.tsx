import { renderToString } from 'react-dom/server';
import App from './App';
import { BLOG_ARTICLES } from './data/blog';
import { getSeoMetaForPath, SITE_URL, type SeoMeta } from './utils/seo';

export const PRERENDER_ROUTES: string[] = [
  '/',
  '/products',
  '/about',
  '/brands',
  '/blog',
  ...BLOG_ARTICLES.map((article) => `/blog/${article.slug}`),
  '/contact',
  '/404',
];

export { SITE_URL };

export function render(url: string): { html: string; seo: SeoMeta } {
  const origin =
    (typeof process !== 'undefined' && process.env?.SITE_URL?.replace(/\/+$/, '')) || SITE_URL;
  const html = renderToString(<App initialPath={url} />);
  const seo = getSeoMetaForPath(url, origin);
  return { html, seo };
}
