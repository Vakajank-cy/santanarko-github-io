// Builds store/apps.json from store/apps.config.json and the newest GitHub release of every app.
// Runs in GitHub Actions (with GITHUB_TOKEN) a few times a day, and can run by hand:  node scripts/build-store.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { esc, view } from '../store/page.mjs';

const OWNER = process.env.STORE_OWNER || 'Vakajank-cy';
const root = new URL('../store/', import.meta.url);
const apps = JSON.parse(await readFile(new URL('apps.config.json', root), 'utf8'));
const json = async (f) => JSON.parse(await readFile(new URL(f, root), 'utf8'));
const changes = await json('changes.json'), shots = await json('shots.json');
const slugOf = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const headers = { 'User-Agent': 'vakajank-store', Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

/** Newest release from the API; falls back to the public release page when the API is not reachable. */
async function latest(repo) {
  const r = await fetch(`https://api.github.com/repos/${OWNER}/${repo}/releases/latest`, { headers });
  if (r.ok) {
    const j = await r.json();
    return {
      tag: j.tag_name, date: (j.published_at || '').slice(0, 10), page: j.html_url,
      assets: (j.assets || []).map((a) => ({ name: a.name, size: a.size, url: a.browser_download_url, downloads: a.download_count })),
    };
  }
  // fallback: follow /releases/latest and read the asset list
  const page = await fetch(`https://github.com/${OWNER}/${repo}/releases/latest`, { headers: { 'User-Agent': headers['User-Agent'] }, redirect: 'follow' });
  if (!page.ok) throw new Error(`${repo}: HTTP ${r.status} / ${page.status}`);
  const tag = decodeURIComponent(page.url.split('/tag/')[1] || '');
  if (!tag) throw new Error(`${repo}: no release`);
  const html = await (await fetch(`https://github.com/${OWNER}/${repo}/releases/expanded_assets/${tag}`, { headers: { 'User-Agent': headers['User-Agent'] } })).text();
  const seen = new Set(); const assets = [];
  for (const m of html.matchAll(/href="(\/[^"]+\/releases\/download\/[^"]+)"/g)) {
    if (seen.has(m[1])) continue; seen.add(m[1]);
    assets.push({ name: decodeURIComponent(m[1].split('/').pop()), size: 0, url: 'https://github.com' + m[1] });
  }
  const d = html.match(/datetime="(\d{4}-\d\d-\d\d)/);
  return { tag, date: d ? d[1] : '', page: page.url, assets };
}

/** Every version with its date and what is new in it, newest first. */
async function history(app, rel) {
  const known = changes[app.id] || {};
  let list = [];
  const r = await fetch(`https://api.github.com/repos/${OWNER}/${app.repo}/releases?per_page=100`, { headers });
  if (r.ok) list = (await r.json()).filter((x) => !x.draft && !x.prerelease).map((x) => ({ tag: x.tag_name, date: (x.published_at || '').slice(0, 10) }));
  if (!list.length) list = Object.keys(known).map((v) => ({ tag: 'v' + v, date: 'v' + v === rel.tag ? rel.date : '' }));
  const n = (v) => v.replace(/^v/, '').split('.').map(Number);
  list.sort((a, b) => { const x = n(a.tag), y = n(b.tag); return y[0] - x[0] || y[1] - x[1] || y[2] - x[2]; });
  const out = [];
  for (const [i, x] of list.entries()) {
    const v = x.tag.replace(/^v/, '');
    let notes = known[v];
    if (!notes && list[i + 1]) { // a version nobody has described yet: the titles of its commits
      const c = await fetch(`https://api.github.com/repos/${OWNER}/${app.repo}/compare/${list[i + 1].tag}...${x.tag}`, { headers });
      if (c.ok) notes = (await c.json()).commits.map((k) => k.commit.message.split('\n')[0]).filter((m) => !/^(merge|prices|publish from|update prices)/i.test(m)).reverse().slice(0, 6).map((m) => [m]);
    }
    if (notes?.length) out.push({ v, date: x.date, notes });
  }
  return out;
}

/** Which files are for which system, best first. */
function classify(assets, skip) {
  const out = [];
  const add = (os, label, a) => out.push({ os, label, name: a.name, url: a.url, size: a.size || 0 });
  const usable = assets.filter((a) => !(skip && new RegExp(skip, 'i').test(a.name)) && !/\.(blockmap|yml|sha256|sig|txt)$/i.test(a.name));
  const pick = (rx, not) => usable.filter((a) => rx.test(a.name) && !(not && not.test(a.name)));
  // Windows: installer first, then a single .exe, then the portable one, then a zip
  const win = [...pick(/setup.*\.exe$/i), ...pick(/\.exe$/i, /setup|portable/i), ...pick(/portable.*\.exe$/i), ...pick(/(win|windows).*\.zip$/i)];
  win.forEach((a) => add('windows', /portable/i.test(a.name) ? 'Portable' : /\.zip$/i.test(a.name) ? 'ZIP' : /setup/i.test(a.name) ? 'Installer' : 'App', a));
  // Mac: Apple silicon, Intel, older Intel Macs
  const mac = pick(/\.dmg$|mac.*\.zip$/i);
  mac.sort((x, y) => rank(x.name) - rank(y.name));
  function rank(n) { return /arm64/i.test(n) ? 0 : /legacy/i.test(n) ? 2 : /x64|intel/i.test(n) ? 1 : 0; }
  mac.forEach((a) => add('mac', /arm64/i.test(a.name) ? 'Apple silicon' : /legacy/i.test(a.name) ? 'Older Intel Mac' : /x64|intel/i.test(a.name) ? 'Intel' : 'App', a));
  pick(/\.AppImage$/i).forEach((a) => add('linux', 'AppImage', a));
  pick(/\.deb$/i).forEach((a) => add('linux', '.deb', a));
  pick(/linux.*\.(zip|tar\.gz)$/i).forEach((a) => add('linux', 'Archive', a));
  pick(/\.apk$/i).forEach((a) => add('android', 'APK', a));
  pick(/\.ipa$/i).forEach((a) => add('ios', 'IPA (sideload)', a));
  pick(/\.html$/i).forEach((a) => add('web', 'Open in browser', a));
  return out;
}

const result = [];
for (const app of apps) {
  try {
    const rel = await latest(app.repo);
    result.push({ ...app, slug: slugOf(app.name), shots: shots[app.id] || [], versions: await history(app, rel), version: rel.tag.replace(/^v/, ''), date: rel.date, release: rel.page,
      source: `https://github.com/${OWNER}/${app.repo}`, downloads: classify(rel.assets, app.skip),
      count: rel.assets.reduce((s, a) => s + (a.downloads || 0), 0) });
    console.log('ok  ', app.id, rel.tag, rel.assets.length, 'files');
  } catch (e) {
    console.warn('skip', app.id, e.message);
    result.push({ ...app, slug: slugOf(app.name), shots: shots[app.id] || [], versions: [], version: '', date: '', release: `https://github.com/${OWNER}/${app.repo}/releases`,
      source: `https://github.com/${OWNER}/${app.repo}`, downloads: [] });
  }
}
await writeFile(new URL('apps.json', root), JSON.stringify({ updated: new Date().toISOString(), owner: OWNER, apps: result.map(({ versions, ...a }) => a) }, null, 1) + '\n');

// AltStore / SideStore source: on an iPhone, add this address once and every app (and its updates) shows up there.
const SITE = `https://${OWNER.toLowerCase()}.github.io/vakajank-cy-github-io/store/`;
const alt = {
  name: "Vakaris' App Store", identifier: 'lt.vakaris.store', subtitle: 'All my iPhone apps', website: SITE, iconURL: SITE + 'icons/store.png', tintColor: '#0071e3',
  description: 'Free, open-source apps by Vakaris Jonas Jankauskas. Updates appear here automatically.',
  apps: result.filter((a) => a.bundle && a.downloads.some((d) => d.os === 'ios')).map((a) => {
    const d = a.downloads.find((x) => x.os === 'ios');
    return {
      name: a.name, bundleIdentifier: a.bundle, developerName: 'Vakaris Jonas Jankauskas', subtitle: a.en, localizedDescription: a.en, iconURL: SITE + `icons/${a.id}.png`, tintColor: a.accent || '#0071e3',
      screenshotURLs: a.shots.map(([f]) => new URL(f, SITE).href), category: { dev: 'developer', create: 'photo-video', games: 'games', media: 'entertainment', life: 'lifestyle', tools: 'utilities', desktop: 'utilities' }[a.category] || 'other',
      versions: [{ version: a.version || '1.0.0', date: a.date || new Date().toISOString().slice(0, 10), downloadURL: d.url, size: d.size || 0, minOSVersion: '15.0', localizedDescription: `${a.name} ${a.version}` }],
      appPermissions: { entitlements: [], privacy: {} },
    };
  }),
  news: [],
};
await writeFile(new URL('altstore.json', root), JSON.stringify(alt, null, 1) + '\n');
console.log('wrote store/altstore.json with', alt.apps.length, 'iPhone apps');
console.log('wrote store/apps.json with', result.length, 'apps');

// one page for every app: store/<name>/index.html
for (const a of result) {
  const near = result.filter((b) => b !== a && b.category === a.category).slice(0, 4).map(({ id, slug, name, en, lt, ru }) => ({ id, slug, name, en, lt, ru }));
  const { screenshot, skip, field, accent, featured, count, was, ...data } = a;
  data.near = near;
  const url = `${SITE}${a.slug}/`, pic = a.shots[0] ? SITE + a.shots[0][0] : `${SITE}icons/${a.id}.png`;
  const ld = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: a.name, description: a.en, url, image: pic, softwareVersion: a.version, dateModified: a.date, operatingSystem: [...new Set(a.downloads.map((d) => d.os))].join(', '), applicationCategory: a.category === 'games' ? 'GameApplication' : 'Application', author: { '@type': 'Person', name: 'Vakaris Jonas Jankauskas' }, offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' } };
  const js = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
  await mkdir(new URL(a.slug + '/', root), { recursive: true });
  await writeFile(new URL(a.slug + '/index.html', root), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(a.name)} · Vakaris' App Store</title>
<meta name="description" content="${esc(a.en)} Free download, version ${esc(a.version)}.">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(a.name)}"><meta property="og:description" content="${esc(a.en)}"><meta property="og:image" content="${pic}"><meta property="og:url" content="${url}">
<link rel="icon" href="../icons/${a.id}.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../page.css">
<script type="application/ld+json">${js(ld)}</script>
</head>
<body>
<div class="top"><div class="wrap"><a class="brand" href="../"><img class="icon" src="../icons/store.png" alt=""><span data-t="brand">Vakaris' App Store</span></a><a class="back" href="../" data-t="back">All apps</a><span role="group" aria-label="Language"><button class="lang" data-lang="en">EN</button><button class="lang" data-lang="lt">LT</button><button class="lang" data-lang="ru">RU</button></span></div></div>
<div id="app">${view(data, { lang: 'en', os: null })}</div>
<footer class="foot"><a href="../" data-t="back">All apps</a><a href="../../">Portfolio</a><a href="https://github.com/Vakajank-cy">GitHub</a><small>© 2026 Vakaris Jonas Jankauskas</small></footer>
<script type="application/json" id="data">${js(data)}</script>
<script type="module" src="../page.mjs"></script>
</body>
</html>
`);
}
console.log('wrote', result.length, 'app pages');
