import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getSeoMetadata, prerenderRoutes, render } from '../dist/server/entry-server.js';

const frontendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(frontendRoot, 'dist');
const template = await readFile(path.join(distRoot, 'index.html'), 'utf8');

const escapeHtml = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

function buildHead(metadata) {
  const tags = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
    `<meta name="robots" content="${escapeHtml(metadata.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(metadata.url)}" />`,
    `<meta property="og:site_name" content="STEMForge" />`,
    `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
    `<meta property="og:type" content="${metadata.ogType}" />`,
    `<meta property="og:url" content="${escapeHtml(metadata.url)}" />`,
    `<meta property="og:image" content="https://www.stemforge.co.ke/ceo.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`,
    `<meta name="twitter:image" content="https://www.stemforge.co.ke/ceo.png" />`,
    `<script type="application/ld+json" data-stemforge-jsonld>${JSON.stringify(metadata.structuredData).replaceAll('<', '\\u003c')}</script>`
  ].join('\n    ');

  return template
    .replace(/\s*<title>[^<]*<\/title>/i, '')
    .replace(/\s*<meta name="description"[^>]*>/i, '')
    .replace(/\s*<meta name="robots"[^>]*>/i, '')
    .replace(/\s*<meta property="og:[^"]+"[^>]*>/gi, '')
    .replace(/\s*<meta name="twitter:[^"]+"[^>]*>/gi, '')
    .replace(/\s*<link rel="canonical"[^>]*>/i, '')
    .replace('</head>', `    ${tags}\n  </head>`);
}

for (const route of prerenderRoutes) {
  const metadata = getSeoMetadata(route);
  const html = render(route);
  if (!html || !html.includes('<main')) {
    throw new Error(`Prerender failed to produce page content for route: ${route}`);
  }

  const outputDirectory = route === '/'
    ? distRoot
    : path.join(distRoot, route.slice(1));
  await mkdir(outputDirectory, { recursive: true });
  const outputPath = path.join(outputDirectory, 'index.html');
  const document = buildHead(metadata).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  await writeFile(outputPath, document, 'utf8');
  console.log(`Prerendered ${route} -> ${path.relative(frontendRoot, outputPath)}`);
}

console.log(`Successfully prerendered ${prerenderRoutes.length} routes.`);
