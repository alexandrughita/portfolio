import fs from 'node:fs';
import assert from 'node:assert/strict';

const endpoint = fs.readFileSync('functions/api/pagespeed.js', 'utf8');
const audit = fs.readFileSync('clay/audit.js', 'utf8');
const ro = fs.readFileSync('index.html', 'utf8');
const en = fs.readFileSync('en/index.html', 'utf8');

assert.match(endpoint, /env\.PAGESPEED_API_KEY/);
assert.doesNotMatch(audit, /AIza[\w-]{20,}/);
assert.match(audit, /fetch\('\/api\/pagespeed'/);
assert.match(endpoint, /runPagespeed/);
for (const category of ['performance', 'accessibility', 'best-practices', 'seo']) assert.ok(endpoint.includes(category));
assert.match(ro, /Salut,<\/span> <span>eu sunt<\/span>/);
assert.match(en, /Hi,<\/span> <span>I'm<\/span>/);
assert.doesNotMatch(ro.slice(ro.indexOf('<section class="hero'), ro.indexOf('<div class="tape"')), /ink[012]\.svg|class="ink"/);
assert.doesNotMatch(en.slice(en.indexOf('<section class="hero'), en.indexOf('<div class="tape"')), /ink[012]\.svg|class="ink"/);
console.log('PageSpeed endpoint and bilingual hero checks passed.');
