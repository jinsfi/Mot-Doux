// Puts the shared header and footer around pages/*.html. Run: node build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const EMAIL = 'random-345@outlook.fr';
const UPDATED = '28 December 2026';
const BASE = '/Mot-Doux/';

const pages = {
  index: ['Mot Doux', 'Learn French from your Lock Screen. New words through the day, each with an example sentence.', ''],
  terms: ['Terms of Use', 'The terms for using Mot Doux and its subscription.', 'terms/'],
  privacy: ['Privacy Policy', 'What Mot Doux keeps on your iPhone, and the little that leaves it.', 'privacy/'],
  support: ['Support', 'Help with Mot Doux: widgets, reminders, subscriptions and your data.', 'support/'],
  report: ['Report a mistake', 'Tell us about a mistake in a Mot Doux word.', 'report/'],
  404: ['Page not found', 'This page does not exist.', '404'],
};

for (const [name, [title, description, path]] of Object.entries(pages)) {
  const body = readFileSync(new URL(`pages/${name}.html`, import.meta.url), 'utf8').replaceAll('{{email}}', EMAIL).replaceAll('{{updated}}', UPDATED).trim();
  const full = name === 'index' ? title : `${title} · Mot Doux`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#F3F4F7">
<meta name="description" content="${description}">
${name === 'report' || name === '404' ? '<meta name="robots" content="noindex">\n' : ''}<title>${full}</title>
<link rel="icon" href="${BASE}icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${BASE}style.css">
</head>
<body>
<header><a class="brand" href="${BASE}"><img src="${BASE}icon.svg" alt="" width="36" height="36">Mot Doux</a></header>
<main>
${body}
</main>
<footer>
<nav aria-label="Pages"><a href="${BASE}support/">Support</a><a href="${BASE}terms/">Terms</a><a href="${BASE}privacy/">Privacy</a></nav>
<p>Mot Doux · <a href="mailto:${EMAIL}">${EMAIL}</a></p>
</footer>
</body>
</html>
`;
  if (path.endsWith('/')) mkdirSync(new URL(path, import.meta.url), { recursive: true });
  writeFileSync(new URL(path.endsWith('/') || !path ? `${path}index.html` : `${path}.html`, import.meta.url), html);
}
console.log(`${Object.keys(pages).length} pages written`);
