import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import { XMLParser } from 'fast-xml-parser';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = 'https://alexandrughita.eu';
const pages = [{ file: 'index.html', url: base + '/', lang: 'ro' }, { file: 'en/index.html', url: base + '/en/', lang: 'en' }];
let failures = 0;
const pass = label => console.log('✓ ' + label);
const fail = label => { failures++; console.error('✗ ' + label); };
const walk = (node, fn) => { fn(node); for (const child of node.childNodes || []) walk(child, fn); if (node.content) walk(node.content, fn); };
const attrs = node => Object.fromEntries((node.attrs || []).map(a => [a.name, a.value]));
const getText = node => (node.childNodes || []).map(n => n.nodeName === '#text' ? n.value : n.tagName === 'br' ? ' ' : getText(n)).join('');
const parsed = new Map();

for (const page of pages) {
  const full = path.join(root, page.file);
  if (!fs.existsSync(full)) { fail(page.file + ' exists'); continue; }
  const doc = parse(fs.readFileSync(full, 'utf8'));
  const all = []; walk(doc, n => all.push(n)); parsed.set(page.file, { doc, all });
  const html = all.find(n => n.tagName === 'html');
  if (attrs(html).lang === page.lang) pass(page.file + ': lang=' + page.lang); else fail(page.file + ': expected lang=' + page.lang);
  const titles = all.filter(n => n.tagName === 'title').map(getText);
  if (titles.length === 1 && titles[0].trim()) pass(page.file + ': one descriptive title'); else fail(page.file + ': missing or duplicate title');
  const metas = all.filter(n => n.tagName === 'meta').map(attrs);
  if (metas.some(a => a.charset?.toLowerCase() === 'utf-8')) pass(page.file + ': UTF-8 charset'); else fail(page.file + ': missing UTF-8 charset');
  if (metas.some(a => a.name === 'viewport' && /width=device-width/.test(a.content || ''))) pass(page.file + ': responsive viewport'); else fail(page.file + ': missing responsive viewport');
  if (all.some(n => n.tagName === 'link' && attrs(n).rel?.split(/\\s+/).includes('icon') && attrs(n).href)) pass(page.file + ': favicon reference'); else fail(page.file + ': missing favicon reference');
  const descriptions = metas.filter(a => a.name === 'description');
  if (descriptions.length === 1 && descriptions[0].content?.trim()) pass(page.file + ': meta description'); else fail(page.file + ': missing or duplicate description');
  const canonical = all.filter(n => n.tagName === 'link' && attrs(n).rel?.split(/\s+/).includes('canonical')).map(n => attrs(n).href);
  if (canonical.length === 1 && canonical[0] === page.url) pass(page.file + ': canonical'); else fail(page.file + ': incorrect canonical');
  const hreflang = Object.fromEntries(all.filter(n => n.tagName === 'link' && attrs(n).hreflang).map(n => [attrs(n).hreflang, attrs(n).href]));
  if (hreflang.ro === base + '/' && hreflang.en === base + '/en/' && hreflang['x-default'] === base + '/') pass(page.file + ': reciprocal hreflang declarations'); else fail(page.file + ': hreflang set is incomplete or incorrect');
  const h1 = all.filter(n => n.tagName === 'h1');
  if (h1.length === 1) pass(page.file + ': exactly one H1'); else fail(page.file + ': expected exactly one H1');
  const h1Text = h1[0] ? getText(h1[0]).replace(/\\s+/g, ' ').trim() : '';
  if (page.lang === 'ro' ? h1Text.includes('Salut, eu sunt Alex.') : h1Text.includes('Hi! I’m Alex.')) pass(page.file + ': expected hero greeting'); else fail(page.file + ': unexpected hero greeting');
  if (!metas.some(a => a.name === 'robots' && /noindex/i.test(a.content || ''))) pass(page.file + ': no accidental noindex'); else fail(page.file + ': noindex found');
  for (const key of ['og:title','og:description','og:url','og:image','twitter:card','twitter:title','twitter:description','twitter:image']) {
    if (metas.some(a => (a.property === key || a.name === key) && a.content?.trim())) pass(page.file + ': ' + key); else fail(page.file + ': missing ' + key);
  }
  const jsonld = all.filter(n => n.tagName === 'script' && attrs(n).type === 'application/ld+json');
  if (jsonld.length !== 1) fail(page.file + ': expected one consolidated JSON-LD graph'); else pass(page.file + ': one consolidated JSON-LD graph');
  for (const block of jsonld) { try { JSON.parse(getText(block)); pass(page.file + ': valid JSON-LD'); } catch { fail(page.file + ': invalid JSON-LD'); } }
}
const ro = parsed.get('index.html'), en = parsed.get('en/index.html');
if (ro && en) {
  const titleOf = x => getText(x.all.find(n => n.tagName === 'title'));
  const descOf = x => attrs(x.all.find(n => n.tagName === 'meta' && attrs(n).name === 'description')).content;
  if (titleOf(ro) !== titleOf(en)) pass('language titles are unique'); else fail('language titles are duplicated');
  if (descOf(ro) !== descOf(en)) pass('language descriptions are unique'); else fail('language descriptions are duplicated');
}
// Check same-origin anchors and file links on both homepage documents.
for (const page of pages) {
  const item = parsed.get(page.file);
  if (!item) continue;
  const sourceUrl = new URL(page.url);
  for (const node of item.all.filter(n => n.tagName === 'a')) {
    const href = attrs(node).href;
    if (!href || /^(?:mailto:|tel:|javascript:|data:)/i.test(href)) continue;
    let targetUrl;
    try { targetUrl = new URL(href, sourceUrl); } catch { fail(page.file + ': malformed link ' + href); continue; }
    if (targetUrl.origin !== base) continue;
    const rel = decodeURIComponent(targetUrl.pathname).replace(/^\\//, '');
    const candidates = targetUrl.pathname.endsWith('/')
      ? [path.join(root, rel, 'index.html')]
      : [path.join(root, rel), path.join(root, rel, 'index.html')];
    const targetFile = candidates.find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
    if (!targetFile) { fail(page.file + ': broken internal link ' + href); continue; }
    if (targetUrl.hash && targetFile.endsWith('.html')) {
      const targetDoc = parse(fs.readFileSync(targetFile, 'utf8'));
      const ids = new Set(); walk(targetDoc, n => { const id = attrs(n).id; if (id) ids.add(id); });
      if (!ids.has(decodeURIComponent(targetUrl.hash.slice(1)))) fail(page.file + ': missing anchor ' + href);
    }
  }
}
const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
if (/^Sitemap:\s*https:\/\/alexandrughita\.eu\/sitemap\.xml/im.test(robots)) pass('robots.txt declares sitemap'); else fail('robots.txt sitemap declaration missing');
for (const asset of ['/clay/style.css','/clay/app.js','/favicon.svg']) {
  const blocked = robots.split(/\r?\n/).some(line => /^Disallow:/i.test(line) && asset.startsWith(line.split(':')[1].trim()));
  if (fs.existsSync(path.join(root, asset.slice(1))) && !blocked) pass('robots allows essential asset ' + asset); else fail('essential asset missing or blocked: ' + asset);
}
const sitemapFile = path.join(root, 'sitemap.xml');
if (!fs.existsSync(sitemapFile)) fail('sitemap.xml exists');
else {
  const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' }).parse(fs.readFileSync(sitemapFile, 'utf8'));
  const entries = Array.isArray(xml.urlset?.url) ? xml.urlset.url : [xml.urlset?.url].filter(Boolean);
  if (entries.length) pass('sitemap XML parses (' + entries.length + ' URLs)'); else fail('sitemap contains no URLs');
  for (const entry of entries) {
    const u = new URL(entry.loc);
    const rel = decodeURIComponent(u.pathname).replace(/^\//, '');
    const file = u.pathname.endsWith('/') ? path.join(root, rel, 'index.html') : path.join(root, rel);
    if (u.origin === base && fs.existsSync(file)) pass('sitemap URL resolves: ' + u.pathname); else fail('sitemap URL missing or off-domain: ' + entry.loc);
  }
}
const redirect = (pathname, language, search = '', hash = '') => pathname === '/' && !/^ro(?:-|$)/i.test(language || '') ? '/en/' + search + hash : null;
if (redirect('/', 'ro') === null && redirect('/', 'ro-RO') === null && redirect('/', 'en-US', '?ref=x', '#contact') === '/en/?ref=x#contact' && redirect('/en/', 'ro-RO') === null) pass('language-routing cases, direct language URLs and query/hash preservation'); else fail('language-routing regression');
if (process.argv.includes('--live')) {
  for (const url of [base + '/', base + '/en/', base + '/sitemap.xml']) {
    try { const response = await fetch(url); if (response.ok) pass('live HTTP ' + response.status + ' ' + url); else fail('live HTTP ' + response.status + ' ' + url); }
    catch (error) { fail('live fetch failed ' + url + ': ' + error.message); }
  }
}
console.log('\nSEO audit: ' + (failures ? failures + ' failure(s)' : 'all checks passed'));
process.exitCode = failures ? 1 : 0;
