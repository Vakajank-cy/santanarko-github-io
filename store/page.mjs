// One app's page: the same code makes the ready HTML (scripts/build-store.mjs) and changes the language or system in the browser.
export const OSES = ['windows', 'mac', 'linux', 'android', 'ios', 'web'];
const ALT = 'https://vakajank-cy.github.io/vakajank-cy-github-io/store/altstore.json';
const STORE_APK = 'https://github.com/Vakajank-cy/vakajank-cy-github-io/releases/latest/download/AppStore.apk';
export const T = {
  en: { brand: "Vakaris' App Store", back: 'All apps', get: 'Get', open: 'Open', update: 'Update', downloading: 'Downloading', forOs: (o) => `for ${o}`, version: 'Version', updated: 'Updated', size: 'Size', works: 'Works on', free: 'Free, open source', price: 'Price',
    shots: 'Screenshots', shot: (n, i) => `${n}, screenshot ${i}`, news: "What's new", v: 'Version', older: (n) => `Older versions (${n})`, install: 'How to install', files: 'Files', source: 'Source code on GitHub', releases: 'All versions on GitHub', more: 'More like this', soon: 'The files for this app are on their way.', notHere: (o) => `There is no ${o} version yet. Choose another device below.`, addAlt: 'Add to AltStore', addSide: 'Add to SideStore', storeApp: 'App Store for Android',
    os: { windows: 'Windows', mac: 'Mac', linux: 'Linux', android: 'Android', ios: 'iPhone', web: 'Browser' }, label: { Installer: 'Installer', Portable: 'Portable, no install', App: 'App', ZIP: 'ZIP', 'Apple silicon': 'Apple chip (M1 and newer)', Intel: 'Intel chip', 'Older Intel Mac': 'Older Intel Mac', AppImage: 'AppImage', '.deb': '.deb for Ubuntu and Debian', Archive: 'Archive', APK: 'APK', 'IPA (sideload)': 'IPA', 'Open in browser': 'HTML file' },
    steps: {
      winSetup: ['Download the installer and open it.', 'If Windows says "Windows protected your PC", choose <b>More info</b>, then <b>Run anyway</b>. The apps are not code-signed yet.', 'Press <b>Install</b>. The app then opens from the Start menu.'],
      winExe: ['Download the file and open it. There is nothing to install.', 'If Windows says "Windows protected your PC", choose <b>More info</b>, then <b>Run anyway</b>. The apps are not code-signed yet.', 'Keep the file in a folder where it can stay, so it can update itself.'],
      winZip: ['Download the ZIP, right-click it and choose <b>Extract all</b>.', 'Open the .exe file in the new folder.', 'If Windows says "Windows protected your PC", choose <b>More info</b>, then <b>Run anyway</b>. The app is not code-signed yet.'],
      macChip: 'Pick the file for your chip. Apple menu → <b>About This Mac</b> shows which one you have.', macDmg: 'Open the .dmg file and drag the app into <b>Applications</b>.', macZip: 'Open the .zip file and move the app into <b>Applications</b>.', macOpen: 'Open the app. If macOS blocks it, go to <b>System Settings → Privacy & Security</b> and press <b>Open Anyway</b>.',
      appimage: 'AppImage: right-click the file, open <b>Properties</b>, allow it to run as a program, then double-click it.', deb: (f) => `.deb: run <code>sudo apt install ./${f}</code> in the folder with the file.`, archive: 'Unpack the archive and open the program inside.',
      apk: ['Download the .apk file and open it.', 'Android asks once if your browser may install apps: allow it, go back and press <b>Install</b>.', 'If Android refuses to update an older version, uninstall that version first. This deletes the data saved in the app.'], apkStore: 'Or install <b>App Store for Android</b> and get all my apps and updates in one place.',
      ios: ['Install <b>AltStore</b> or <b>SideStore</b> on your iPhone.', 'Add my source with a button below. All my iPhone apps and their updates show up there.', 'Choose this app and press <b>Free</b>. With a free Apple account, refresh it every 7 days.'],
      web: ['Download the .html file.', 'Open it in any browser. There is nothing to install.'] } },
  lt: { brand: 'Vakario App Store', back: 'Visos programos', get: 'Gauti', open: 'Atidaryti', update: 'Atnaujinti', downloading: 'Siunčiama', forOs: (o) => `skirta ${o}`, version: 'Versija', updated: 'Atnaujinta', size: 'Dydis', works: 'Veikia', free: 'Nemokama, atviro kodo', price: 'Kaina',
    shots: 'Ekrano nuotraukos', shot: (n, i) => `${n}, ${i} ekrano nuotrauka`, news: 'Kas naujo', v: 'Versija', older: (n) => `Senesnės versijos (${n})`, install: 'Kaip įdiegti', files: 'Failai', source: "Kodas GitHub'e", releases: "Visos versijos GitHub'e", more: 'Panašios programos', soon: 'Šios programos failai jau pakeliui.', notHere: (o) => `${o} versijos dar nėra. Žemiau pasirink kitą įrenginį.`, addAlt: 'Pridėti į AltStore', addSide: 'Pridėti į SideStore', storeApp: 'App Store programėlė Android',
    os: { windows: 'Windows', mac: 'Mac', linux: 'Linux', android: 'Android', ios: 'iPhone', web: 'Naršyklė' }, label: { Installer: 'Diegimo programa', Portable: 'Be diegimo', App: 'Programa', ZIP: 'ZIP', 'Apple silicon': 'Apple lustas (M1 ir naujesni)', Intel: 'Intel lustas', 'Older Intel Mac': 'Senesnis Intel Mac', AppImage: 'AppImage', '.deb': '.deb (Ubuntu ir Debian)', Archive: 'Archyvas', APK: 'APK', 'IPA (sideload)': 'IPA', 'Open in browser': 'HTML failas' },
    steps: {
      winSetup: ['Atsisiųsk diegimo programą ir ją atidaryk.', 'Jei Windows parašo „Windows protected your PC“, spausk <b>More info</b>, tada <b>Run anyway</b>. Programos dar nepasirašytos.', 'Spausk <b>Įdiegti</b>. Tada programą rasi „Start“ meniu.'],
      winExe: ['Atsisiųsk failą ir jį atidaryk. Diegti nieko nereikia.', 'Jei Windows parašo „Windows protected your PC“, spausk <b>More info</b>, tada <b>Run anyway</b>. Programos dar nepasirašytos.', 'Laikyk failą nuolatiniame aplanke, kad programa galėtų pati atsinaujinti.'],
      winZip: ['Atsisiųsk ZIP, spustelk dešiniu pelės mygtuku ir pasirink <b>Extract all</b>.', 'Naujame aplanke atidaryk .exe failą.', 'Jei Windows parašo „Windows protected your PC“, spausk <b>More info</b>, tada <b>Run anyway</b>. Programa dar nepasirašyta.'],
      macChip: 'Pasirink failą pagal savo lustą. Jį rodo Apple meniu → <b>About This Mac</b>.', macDmg: 'Atidaryk .dmg failą ir nutempk programą į <b>Applications</b>.', macZip: 'Atidaryk .zip failą ir perkelk programą į <b>Applications</b>.', macOpen: 'Atidaryk programą. Jei macOS neleidžia, eik į <b>System Settings → Privacy & Security</b> ir spausk <b>Open Anyway</b>.',
      appimage: 'AppImage: spustelk failą dešiniu mygtuku, atidaryk <b>Properties</b>, leisk vykdyti kaip programą ir spustelk dukart.', deb: (f) => `.deb: aplanke su failu paleisk <code>sudo apt install ./${f}</code>.`, archive: 'Išpakuok archyvą ir atidaryk programą.',
      apk: ['Atsisiųsk .apk failą ir jį atidaryk.', 'Android vieną kartą paklaus, ar naršyklė gali diegti programėles: leisk, grįžk ir spausk <b>Įdiegti</b>.', 'Jei Android neleidžia atnaujinti senesnės versijos, pirma ją pašalink. Tai ištrins programėlėje išsaugotus duomenis.'], apkStore: 'Arba įsidiek <b>App Store programėlę Android</b>: visos mano programos ir atnaujinimai vienoje vietoje.',
      ios: ['Įsidiek <b>AltStore</b> arba <b>SideStore</b> savo iPhone.', 'Mygtuku žemiau pridėk mano šaltinį. Ten atsiras visos mano iPhone programos ir jų atnaujinimai.', 'Pasirink šią programą ir spausk <b>Free</b>. Su nemokama Apple paskyra ją reikia atnaujinti kas 7 dienas.'],
      web: ['Atsisiųsk .html failą.', 'Atidaryk jį bet kurioje naršyklėje. Diegti nieko nereikia.'] } },
  ru: { brand: 'App Store Вакариса', back: 'Все приложения', get: 'Скачать', open: 'Открыть', update: 'Обновить', downloading: 'Загрузка', forOs: (o) => `для ${o}`, version: 'Версия', updated: 'Обновлено', size: 'Размер', works: 'Работает на', free: 'Бесплатно, открытый код', price: 'Цена',
    shots: 'Скриншоты', shot: (n, i) => `${n}, скриншот ${i}`, news: 'Что нового', v: 'Версия', older: (n) => `Старые версии (${n})`, install: 'Как установить', files: 'Файлы', source: 'Код на GitHub', releases: 'Все версии на GitHub', more: 'Похожие приложения', soon: 'Файлы этого приложения уже в пути.', notHere: (o) => `Версии для ${o} пока нет. Выбери другое устройство ниже.`, addAlt: 'Добавить в AltStore', addSide: 'Добавить в SideStore', storeApp: 'App Store для Android',
    os: { windows: 'Windows', mac: 'Mac', linux: 'Linux', android: 'Android', ios: 'iPhone', web: 'Браузер' }, label: { Installer: 'Установщик', Portable: 'Без установки', App: 'Приложение', ZIP: 'ZIP', 'Apple silicon': 'Чип Apple (M1 и новее)', Intel: 'Чип Intel', 'Older Intel Mac': 'Старый Mac с Intel', AppImage: 'AppImage', '.deb': '.deb (Ubuntu и Debian)', Archive: 'Архив', APK: 'APK', 'IPA (sideload)': 'IPA', 'Open in browser': 'HTML-файл' },
    steps: {
      winSetup: ['Скачай установщик и открой его.', 'Если Windows пишет «Windows protected your PC», нажми <b>More info</b>, затем <b>Run anyway</b>. Приложения пока не подписаны.', 'Нажми <b>Установить</b>. Приложение появится в меню «Пуск».'],
      winExe: ['Скачай файл и открой его. Устанавливать ничего не нужно.', 'Если Windows пишет «Windows protected your PC», нажми <b>More info</b>, затем <b>Run anyway</b>. Приложения пока не подписаны.', 'Храни файл в постоянной папке, чтобы приложение могло обновляться само.'],
      winZip: ['Скачай ZIP, щёлкни правой кнопкой и выбери <b>Extract all</b>.', 'Открой .exe в новой папке.', 'Если Windows пишет «Windows protected your PC», нажми <b>More info</b>, затем <b>Run anyway</b>. Приложение пока не подписано.'],
      macChip: 'Выбери файл для своего чипа. Его показывает меню Apple → <b>About This Mac</b>.', macDmg: 'Открой .dmg и перетащи приложение в <b>Applications</b>.', macZip: 'Открой .zip и перенеси приложение в <b>Applications</b>.', macOpen: 'Открой приложение. Если macOS не разрешает, зайди в <b>System Settings → Privacy & Security</b> и нажми <b>Open Anyway</b>.',
      appimage: 'AppImage: щёлкни файл правой кнопкой, открой <b>Properties</b>, разреши запуск как программы и щёлкни дважды.', deb: (f) => `.deb: в папке с файлом выполни <code>sudo apt install ./${f}</code>.`, archive: 'Распакуй архив и открой программу.',
      apk: ['Скачай .apk и открой его.', 'Android один раз спросит, можно ли браузеру устанавливать приложения: разреши, вернись и нажми <b>Установить</b>.', 'Если Android не обновляет старую версию, сначала удали её. Данные в приложении при этом удалятся.'], apkStore: 'Или установи <b>App Store для Android</b>: все мои приложения и обновления в одном месте.',
      ios: ['Установи <b>AltStore</b> или <b>SideStore</b> на iPhone.', 'Добавь мой источник кнопкой ниже. Там появятся все мои приложения для iPhone и их обновления.', 'Выбери это приложение и нажми <b>Free</b>. С бесплатным Apple ID его нужно обновлять каждые 7 дней.'],
      web: ['Скачай .html файл.', 'Открой его в любом браузере. Устанавливать ничего не нужно.'] } },
};
const LOC = { en: 'en-GB', lt: 'lt-LT', ru: 'ru-RU' }, IX = { en: 0, lt: 1, ru: 2 };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const size = (b) => !b ? '' : b > 1e9 ? (b / 1073741824).toFixed(1) + ' GB' : b > 1e6 ? Math.round(b / 1048576) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
const date = (d, l) => d ? new Date(d + 'T12:00:00Z').toLocaleDateString(LOC[l], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';

function steps(os, files, t) {
  const s = t.steps, has = (l) => files.some((f) => f.label === l), out = [];
  if (os === 'windows') return has('Installer') ? s.winSetup : has('App') || has('Portable') && !files.every((f) => /\.zip$/i.test(f.name)) ? s.winExe : s.winZip;
  if (os === 'mac') return [...(files.length > 1 ? [s.macChip] : []), files.some((f) => /\.dmg$/i.test(f.name)) ? s.macDmg : s.macZip, s.macOpen];
  if (os === 'linux') { if (has('AppImage')) out.push(s.appimage); const d = files.find((f) => f.label === '.deb'); if (d) out.push(s.deb(esc(d.name))); if (has('Archive')) out.push(s.archive); return out; }
  if (os === 'android') return [...s.apk, s.apkStore];
  return os === 'ios' ? s.ios : s.web;
}

/** ctx: {lang, os: the visitor's system, tab: chosen system, and: {installed version, newer()} inside the Android store app} */
export function view(a, ctx) {
  const l = ctx.lang, t = T[l], by = {};
  a.downloads.forEach((d) => (by[d.os] ||= []).push(d));
  const list = OSES.filter((o) => by[o]), mine = by[ctx.os] ? ctx.os : null;
  const tab = by[ctx.tab] ? ctx.tab : mine || list[0], main = by[mine || (by.web ? 'web' : list[0])]?.[0];
  const osMain = main?.os;
  let get = '';
  if (main) {
    let label = t.get, at = '';
    if (ctx.and && osMain === 'android' && a.bundle) {
      const have = ctx.and.have;
      if (have != null && !ctx.and.newer) { label = t.open; at = ` data-open="${esc(a.bundle)}"`; } else { if (have != null) label = t.update; at = ` data-apk="${esc(main.url)}" data-name="${esc(main.name)}"`; }
    }
    get = `<a class="get" href="${esc(main.url)}"${at}>${label}</a><span class="for">${t.forOs(t.os[osMain])}${main.size ? ', ' + size(main.size) : ''}</span>`;
  }
  const log = (v) => `<section class="ver"><h3>${esc(v.v)}</h3>${v.date ? `<time datetime="${v.date}">${date(v.date, l)}</time>` : ''}<ul>${v.notes.map((n) => `<li>${esc(n[IX[l]] ?? n[0])}</li>`).join('')}</ul></section>`;
  const vs = a.versions || [];
  const panel = (o) => `<div class="how" id="how-${o}" role="tabpanel"${o === tab ? '' : ' hidden'}><ol>${steps(o, by[o], t).map((x) => `<li>${x}</li>`).join('')}</ol>
      ${o === 'ios' ? `<p class="acts"><a class="pill" href="altstore://source?url=${encodeURIComponent(ALT)}">${t.addAlt}</a><a class="pill" href="sidestore://source?url=${encodeURIComponent(ALT)}">${t.addSide}</a></p>` : o === 'android' && !ctx.and ? `<p class="acts"><a class="pill" href="${STORE_APK}">${t.storeApp}</a></p>` : ''}
      <div class="files">${by[o].map((d) => `<a href="${esc(d.url)}"${ctx.and && o === 'android' ? ` data-apk="${esc(d.url)}" data-name="${esc(d.name)}"` : ''}><b>${esc(t.label[d.label] || d.label)}</b><small>${esc(d.name)}</small><span>${size(d.size)}</span></a>`).join('')}</div></div>`;
  return `<header class="head" style="--a:${esc(a.tile?.[0] || '#4fa3c7')};--b:${esc(a.tile?.[1] || '#0f3157')};--e:${esc(a.tile?.[2] || '#37bdeb')}"><div class="wrap">
    <img class="icon" src="../icons/${esc(a.id)}.png" alt="" width="168" height="168">
    <div><h1>${esc(a.name)}</h1><p>${esc(a[l] || a.en)}</p><div class="cta">${get || `<span class="for">${t.soon}</span>`}</div>${list.length && !mine && ctx.os ? `<p class="none">${t.notHere(t.os[ctx.os])}</p>` : ''}</div></div></header>
  <main class="wrap">
    <dl class="facts"><div><dt>${t.version}</dt><dd>${esc(a.version || '–')}</dd></div><div><dt>${t.updated}</dt><dd>${date(a.date, l) || '–'}</dd></div><div><dt>${t.works}</dt><dd>${list.map((o) => t.os[o]).join(', ') || '–'}</dd></div><div><dt>${t.price}</dt><dd>${a.closed ? t.free.split(',')[0] : t.free}</dd></div></dl>
    ${a.shots?.length ? `<section aria-label="${t.shots}"><h2>${t.shots}</h2><div class="shots" tabindex="0">${a.shots.map(([f, w, h], i) => `<a href="../${esc(f)}"${h > w ? ' class="tall"' : ''}><img src="../${esc(f)}" width="${w}" height="${h}" alt="${esc(t.shot(a.name, i + 1))}"${i > 1 ? ' loading="lazy"' : ''}></a>`).join('')}</div></section>` : ''}
    ${list.length ? `<section id="install"><h2>${t.install}</h2><div class="tabs" role="tablist">${list.map((o) => `<button role="tab" aria-controls="how-${o}" aria-selected="${o === tab}" data-tab="${o}">${t.os[o]}</button>`).join('')}</div>${list.map(panel).join('')}</section>` : ''}
    ${vs.length ? `<section id="changelog"><h2>${t.news}</h2>${vs.slice(0, 3).map(log).join('')}${vs.length > 3 ? `<details${ctx.older ? ' open' : ''}><summary>${t.older(vs.length - 3)}</summary>${vs.slice(3).map(log).join('')}</details>` : ''}</section>` : ''}
    <p class="links"><a href="${esc(a.source)}">${t.source}</a><a href="${esc(a.release)}">${t.releases}</a></p>
    ${a.near?.length ? `<section><h2>${t.more}</h2><div class="near">${a.near.map((n) => `<a href="../${n.slug}/"><img class="icon" src="../icons/${esc(n.id)}.png" alt="" width="72" height="72" loading="lazy"><span><b>${esc(n.name)}</b>${esc(n[l] || n.en)}</span></a>`).join('')}</div></section>` : ''}
  </main>`;
}

if (typeof document !== 'undefined') {
  const a = JSON.parse(document.getElementById('data').textContent), AND = window.StoreAndroid || null, ua = navigator.userAgent, root = document.getElementById('app');
  const os = AND || /Android/i.test(ua) ? 'android' : /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : /Windows/i.test(ua) ? 'windows' : /Macintosh/i.test(ua) ? 'mac' : /Linux|CrOS/i.test(ua) ? 'linux' : null;
  let lang; try { lang = localStorage.getItem('store-lang'); } catch {}
  if (!T[lang]) lang = /^lt/i.test(navigator.language) ? 'lt' : /^(ru|uk|be|kk)/i.test(navigator.language) ? 'ru' : 'en';
  let tab = null, older = false;
  const parts = (v) => String(v || '').replace(/^v/, '').split('.').map((x) => parseInt(x, 10) || 0);
  const newer = (x, y) => { const p = parts(x), q = parts(y); for (let i = 0; i < 3; i++) if ((p[i] || 0) !== (q[i] || 0)) return (p[i] || 0) > (q[i] || 0); return false; };
  const draw = () => {
    let and = null;
    if (AND) { let have; try { have = JSON.parse(AND.installed(JSON.stringify([a.bundle])))[a.bundle]; } catch {} and = { have, newer: have != null && newer(a.version, have) }; }
    const x = root.querySelector('.shots')?.scrollLeft;
    root.innerHTML = view(a, { lang, os, tab, and, older });
    if (x) root.querySelector('.shots').scrollLeft = x;
    document.documentElement.lang = lang; document.title = `${a.name} · ${T[lang].brand}`;
    document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = T[lang][e.dataset.t]; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  };
  window.storeRefresh = draw;
  document.addEventListener('toggle', (e) => { if (e.target.matches('details')) older = e.target.open; }, true);
  document.addEventListener('keydown', (e) => { const b = e.target.closest?.('[data-tab]'); if (!b || !/^Arrow(Left|Right)$/.test(e.key)) return; const all = [...root.querySelectorAll('[data-tab]')]; tab = all[(all.indexOf(b) + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length].dataset.tab; draw(); root.querySelector(`[data-tab=${tab}]`).focus(); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]'); if (b) { tab = b.dataset.tab; draw(); root.querySelector(`[data-tab=${tab}]`).focus(); return; }
    const g = e.target.closest('[data-lang]'); if (g) { lang = g.dataset.lang; try { localStorage.setItem('store-lang', lang); } catch {} draw(); return; }
    const o = e.target.closest('[data-open]'); if (o && AND) { e.preventDefault(); AND.open(o.dataset.open); return; }
    const k = e.target.closest('[data-apk]');
    if (k && AND) {
      e.preventDefault(); if (k.dataset.busy) return;
      const id = AND.install(k.dataset.apk, k.dataset.name); if (id === '-1') return;
      k.dataset.busy = '1'; const out = k.querySelector('span') || k;
      const tick = () => { let p = {}; try { p = JSON.parse(AND.progress(id)); } catch {}
        if (p.status === 'running') { out.textContent = p.total > 0 ? Math.round((p.done / p.total) * 100) + '%' : T[lang].downloading; setTimeout(tick, 500); } else { delete k.dataset.busy; out.textContent = p.status === 'failed' ? '✕' : '✓'; } };
      tick();
    }
  });
  draw();
}
