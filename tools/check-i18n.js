// Translation coverage check. Run from the project root:  node tools/check-i18n.js
//  1. every i18n.js key exists in both languages, with matching shape and {placeholders}
//  2. every { en, ar } pair in data.js has both sides filled
//  3. every key used by index.html / script.js / geoai-demo.js is defined
//  4. no hardcoded English interface text in the rendering scripts (bypassing t())
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || path.join(__dirname, '..');
const ctx = { window: {}, console, document: { documentElement: { lang: 'ar' }, querySelectorAll: () => [] }, localStorage: { setItem() {} } };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'i18n.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8') +
  ';this.D={HACKATHON,PROJECTS,DEMO_KB,DEMO_SUGGESTIONS,DEMO_FALLBACK,DEMO_GREETING};', ctx);
const S = ctx.window.I18n.strings; let bad = 0;
const shape = v => Array.isArray(v) ? 'array:' + v.length + ':' + v.map(shape).join(',') : (v && typeof v === 'object') ? 'obj:' + Object.keys(v).sort().join(',') : typeof v;
for (const k of new Set([...Object.keys(S.en), ...Object.keys(S.ar)])) {
  if (!(k in S.en) || !(k in S.ar)) { console.log('MISSING key', k, 'en' in S && k in S.en ? 'ar' : 'en'); bad++; continue; }
  if (shape(S.en[k]) !== shape(S.ar[k])) { console.log('SHAPE mismatch', k); bad++; }
  const ph = s => JSON.stringify(s).match(/\{\w+\}/g)?.sort().join() || '';
  if (ph(S.en[k]) !== ph(S.ar[k])) { console.log('PLACEHOLDER mismatch', k); bad++; }
}
let pairs = 0;
(function walk(v, p) {
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, p + '[' + i + ']'));
  if (v && typeof v === 'object') {
    if ('en' in v || 'ar' in v) { pairs++; if (!v.en || !v.ar) { console.log('INCOMPLETE pair', p); bad++; } return; }
    return Object.keys(v).forEach(k => walk(v[k], p + '.' + k));
  }
  if (typeof v === 'string' && /[a-z]{4,} [a-z]{3,} [a-z]{3,}/i.test(v) && !/^\s*EDIT:/.test(v) && !/\.(png|jpe?g|svg|mp4)$|^https?:/.test(v) && !p.includes('.k['))
    console.log('NOTE plain English string (not a pair):', p, JSON.stringify(v.slice(0, 60)));
})(ctx.D, 'data');
const used = new Set();
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const m of html.matchAll(/data-i18n(?:-html)?="([^"]+)"/g)) used.add(m[1]);
// Literal capitalised words inside markup strings or accessible attributes in
// the renderers are interface text that should come from t() instead.
for (const f of ['script.js', 'assets/geoai-demo.js']) {
  fs.readFileSync(path.join(root, f), 'utf8').split('\n').forEach((line, i) => {
    if (/^\s*(\/\/|\/?\*)/.test(line)) return;
    const hit = line.match(/>\s*[A-Z][a-z]+(?: [A-Za-z]+)*\s*<|(?:aria-label|title|alt|placeholder)="[A-Z][a-z]+ [a-z]/);
    if (hit) { console.log(`HARDCODED ${f}:${i + 1}  ${hit[0]}`); bad++; }
  });
}
for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) m[1].split(';').forEach(x => used.add(x.split(':')[1].trim()));
for (const f of ['script.js', 'assets/geoai-demo.js'])
  for (const m of fs.readFileSync(path.join(root, f), 'utf8').matchAll(/\bt\('([^']+)'/g)) used.add(m[1]);
for (const k of used) if (!k.startsWith('kind.') && !(k in S.en)) { console.log('UNDEFINED key used', k); bad++; }
const unused = Object.keys(S.en).filter(k => !used.has(k) && !k.startsWith('kind.'));
console.log(`keys: ${Object.keys(S.en).length} en / ${Object.keys(S.ar).length} ar · content pairs: ${pairs} · keys referenced: ${used.size}`);
if (unused.length) console.log('unreferenced keys:', unused.join(', '));
console.log(bad ? `FAIL (${bad} problems)` : 'PASS');
process.exit(bad ? 1 : 0);
