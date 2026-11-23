import { createServer, loadEnv } from 'vite';
import React from 'react';
import { createServer as createHttpServer } from 'node:http';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gzipSync, brotliCompressSync } from 'node:zlib';
import { siteUrl, escapeHtml } from './seo.mjs';

const modeIndex = process.argv.indexOf('--mode');
const mode = modeIndex >= 0 ? process.argv[modeIndex + 1] : 'production';
const url = siteUrl(process.env.VITE_SITE_URL || loadEnv(mode, process.cwd(), '').VITE_SITE_URL);
const server = await createServer({ configFile: false, server: { middlewareMode: true, hmr: { server: createHttpServer() }, watch: null }, appType: 'custom' });
try {
  const { default: App, projects } = await server.ssrLoadModule('/src/App.tsx');
  const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
  const assetUrl = path => {
    const key = path.replace(/^\//, '').split('?')[0];
    if (!manifest[key]?.file) throw new Error(`Missing built asset: ${path}`);
    return '/' + manifest[key].file;
  };
  let markup = renderToString(React.createElement(App));
  markup = markup.replace(/src="(\/src\/[^"?]+(?:\?[^" ]*)?)"/g, (_, path) => `src="${assetUrl(path)}"`);
  const personId = url + '#person';
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Person', '@id': personId, name: 'Oge Obubu', url, image: new URL(assetUrl('/src/components/img/main-portrait.webp'), url).href,
        jobTitle: 'Senior Full-Stack & Frontend Software Engineer', address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
        knowsAbout: ['React', 'React Native', 'TypeScript', 'Node.js', 'Nest.js', 'PostgreSQL', 'Technical SEO', 'Fintech', 'E-commerce'],
        worksFor: ['Novafoundry Technologies', 'Foodmartex Nigeria Limited'].map(name => ({ '@type': 'Organization', name })),
        sameAs: ['https://github.com/ogeobubu', 'https://linkedin.com/in/oge-obubu', 'https://x.com/ogeobubu'] },
      { '@type': 'WebSite', '@id': url + '#website', url, name: 'Oge Obubu Portfolio', publisher: { '@id': personId }, inLanguage: 'en' },
      { '@type': 'ProfilePage', '@id': url + '#profile', url, name: 'Oge Obubu — Software Engineer & Frontend Developer', mainEntity: { '@id': personId }, isPartOf: { '@id': url + '#website' }, hasPart: { '@id': url + '#projects' } },
      { '@type': 'ItemList', '@id': url + '#projects', name: 'Selected software projects by Oge Obubu', numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({ '@type': 'ListItem', position: index + 1, item: {
          '@type': 'SoftwareApplication', '@id': url + '#project-' + (index + 1), name: project.name, url: project.href, description: project.description,
          applicationCategory: project.name === 'Foodmartex Mobile' ? 'MobileApplication' : 'WebApplication',
          operatingSystem: project.name === 'Foodmartex Mobile' ? 'Android' : 'Web browser',
          keywords: project.technologies.join(', '), featureList: project.technologies,
          image: new URL(assetUrl(project.image), url).href,
        } })) },
    ],
  };
  const json = JSON.stringify(schema).replaceAll('<', '\\u003c');
  const hash = createHash('sha256').update(json).digest('base64');
  let html = await readFile('dist/index.html', 'utf8');
  html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
    .replace("script-src 'self'", `script-src 'self' 'sha256-${hash}'`)
    .replace('</head>', `<script type="application/ld+json">${json}</script>\n</head>`);
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`;
  const lastmod = loadEnv(mode, process.cwd(), '').VITE_SITE_LASTMOD || '2026-11-23';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod) || Number.isNaN(Date.parse(lastmod))) throw new Error('VITE_SITE_LASTMOD must be YYYY-MM-DD');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escapeHtml(url)}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url></urlset>\n`;
  for (const [name, content] of Object.entries({ 'index.html': html, 'robots.txt': robots, 'sitemap.xml': sitemap })) {
    await writeFile(`dist/${name}`, content);
    await writeFile(`dist/${name}.gz`, gzipSync(content));
    await writeFile(`dist/${name}.br`, brotliCompressSync(content));
  }
  console.log(`Prerendered portfolio: ${projects.length} projects, canonical ${url}`);
} finally { await server.close(); }
