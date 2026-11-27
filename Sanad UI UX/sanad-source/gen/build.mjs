// Builds every artboard (.dc.html) from the screen modules (s*.mjs).
// The canvas index is only ever added to: entries that already exist are left exactly as they are.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { kit, page } from './core.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '../project');
fs.mkdirSync(out, { recursive: true });

const screens = {};
for (const f of fs.readdirSync(here).filter((f) => /^s\d.*\.mjs$/.test(f)).sort()) {
  Object.assign(screens, (await import(pathToFileURL(path.join(here, f)).href)).default);
}

// id -> [light file stem, frame title]
const META = {
  lang: ['01a-Language', '1a · Language'], phone: ['01b-Phone', '1b · Phone number'], code: ['01c-Code', '1c · SMS code'],
  profile: ['01d-Profile', '1d · Name and photo'], medical: ['01e-Medical', '1e · Medical info'], contact: ['01f-Contact', '1f · Emergency contact'],
  permLocation: ['01g-Location', '1g · Permission: location'], permNotify: ['01h-Notifications', '1h · Permission: notifications'], permMotion: ['01i-Motion', '1i · Permission: motion'],
  home: ['Main', '2 · Home (family map)'], member: ['03-Member', '3 · Member detail'],
  family: ['04a-Family', '4a · Family management'], invite: ['04b-Invite', '4b · Invite'], sharing: ['04c-Sharing', '4c · Who can see my location'],
  zones: ['05a-Zones', '5a · Safe zones'], zoneEdit: ['05b-Zone-Editor', '5b · Zone editor'],
  drive: ['06-Drive', '6 · Drive mode'],
  sos: ['07a-SOS', '7a · SOS, idle (press and hold)'], sosFilling: ['07b-SOS-Filling', '7b · SOS, filling'], sosSent: ['07c-SOS-Sent', '7c · SOS, triggered'], sosIdle: ['SOS', 'SOS, idle'],
  countdown: ['08-Countdown', '8 · Countdown'], emSelf: ['09-Emergency-Self', '9 · Active emergency (you)'], emFamily: ['10-Emergency-Family', '10 · Active emergency (family)'],
  alerts: ['11-Alerts', '11 · Alerts history'], contacts: ['12a-Contacts', '12a · Emergency contacts'], contactEdit: ['12b-Contact-Edit', '12b · Edit contact'],
  devices: ['13a-Devices', '13a · Devices'], pair: ['13b-Pair', '13b · Pair a device'], me: ['14-Me', '14 · Me'],
};
const PITCH = 470;
const ONB = ['lang', 'phone', 'code', 'profile', 'medical', 'contact', 'permLocation', 'permNotify', 'permMotion'];
const FAM = ['home', 'member', 'family', 'invite', 'sharing', 'zones', 'zoneEdit'];
const EMG = ['drive', 'sos', 'sosFilling', 'sosSent', 'countdown', 'emSelf', 'emFamily'];
const REC = ['alerts', 'contacts', 'contactEdit', 'devices', 'pair', 'me'];
const DARK = ['home', 'drive', 'sosIdle', 'emSelf', 'emFamily', 'alerts'];
const AR = ['phone', 'home', 'member', 'sosIdle', 'countdown', 'emFamily'];
const ROWS = [
  // First design (Option 4 palette). Links resolve inside each row, exactly as first published.
  { page: 'screens', y: 0, numbered: true, title: 'Onboarding', ids: ONB },
  { page: 'screens', y: 1200, numbered: true, title: 'Family and safe zones', ids: FAM },
  { page: 'screens', y: 2400, numbered: true, title: 'Protection and emergency', ids: EMG },
  { page: 'screens', y: 3600, numbered: true, title: 'History, contacts, devices, settings', ids: REC },
  { page: 'dark', y: 0, theme: 'dark', dark: true, prefix: 'Dark-', title: 'Dark mode: key screens', ids: DARK },
  { page: 'arabic', y: 0, lang: 'ar', prefix: 'AR-', title: 'Arabic, right to left: key screens', ids: AR },
  { page: 'arabic', y: 1200, lang: 'ar', theme: 'dark', dark: true, prefix: 'AR-Dark-', title: 'Arabic in dark mode', ids: ['home', 'emFamily'] },
  // Option 1 palette (Trust & Protection). The four light rows share one link group, so tabs reach every row.
  { page: 'o1-screens', y: 0, theme: 'trustLight', prefix: 'P1-', numbered: true, group: 'o1', title: 'Option 1 · Onboarding', ids: ONB },
  { page: 'o1-screens', y: 1200, theme: 'trustLight', prefix: 'P1-', numbered: true, group: 'o1', title: 'Option 1 · Family and safe zones', ids: FAM },
  { page: 'o1-screens', y: 2400, theme: 'trustLight', prefix: 'P1-', numbered: true, group: 'o1', title: 'Option 1 · Protection and emergency', ids: EMG },
  { page: 'o1-screens', y: 3600, theme: 'trustLight', prefix: 'P1-', numbered: true, group: 'o1', title: 'Option 1 · History, contacts, devices, settings', ids: REC },
  { page: 'o1-dark', y: 0, theme: 'trustDark', dark: true, prefix: 'P1-Dark-', title: 'Option 1 · Dark mode: key screens', ids: DARK },
  { page: 'o1-arabic', y: 0, theme: 'trustLight', lang: 'ar', prefix: 'P1-AR-', title: 'Option 1 · Arabic, right to left: key screens', ids: AR },
  { page: 'o1-arabic', y: 1200, theme: 'trustDark', dark: true, lang: 'ar', prefix: 'P1-AR-Dark-', title: 'Option 1 · Arabic in dark mode', ids: ['home', 'emFamily'] },
  // Palette extracted from the user's picture. Same structure as Option 1.
  { page: 'pic-screens', y: 0, theme: 'picLight', prefix: 'Pic-', numbered: true, group: 'pic', title: 'Picture palette · Onboarding', ids: ONB },
  { page: 'pic-screens', y: 1200, theme: 'picLight', prefix: 'Pic-', numbered: true, group: 'pic', title: 'Picture palette · Family and safe zones', ids: FAM },
  { page: 'pic-screens', y: 2400, theme: 'picLight', prefix: 'Pic-', numbered: true, group: 'pic', title: 'Picture palette · Protection and emergency', ids: EMG },
  { page: 'pic-screens', y: 3600, theme: 'picLight', prefix: 'Pic-', numbered: true, group: 'pic', title: 'Picture palette · History, contacts, devices, settings', ids: REC },
  { page: 'pic-dark', y: 0, theme: 'picDark', dark: true, prefix: 'Pic-Dark-', title: 'Picture palette · Dark mode: key screens', ids: DARK },
  { page: 'pic-arabic', y: 0, theme: 'picLight', lang: 'ar', prefix: 'Pic-AR-', title: 'Picture palette · Arabic, right to left: key screens', ids: AR },
  { page: 'pic-arabic', y: 1200, theme: 'picDark', dark: true, lang: 'ar', prefix: 'Pic-AR-Dark-', title: 'Picture palette · Arabic in dark mode', ids: ['home', 'emFamily'] },
];
const SOLO = [
  { id: 'components', theme: 'light', file: 'Components', page: 'components', x: 0 },
  { id: 'wordmark', theme: 'light', file: 'Wordmark', page: 'components', x: 1520 },
  { id: 'components', theme: 'trustLight', file: 'P1-Components', page: 'o1-components', x: 0, frame: 'Component sheet · Option 1' },
  { id: 'components', theme: 'picLight', file: 'Pic-Components', page: 'pic-components', x: 0, frame: 'Component sheet · picture palette' },
];
const PAGES = [
  { id: 'screens', name: 'Screens · light' }, { id: 'dark', name: 'Dark mode' }, { id: 'arabic', name: 'Arabic · RTL' }, { id: 'components', name: 'Components' },
  { id: 'o1-screens', name: 'Option 1 · Screens' }, { id: 'o1-dark', name: 'Option 1 · Dark mode' }, { id: 'o1-arabic', name: 'Option 1 · Arabic · RTL' }, { id: 'o1-components', name: 'Option 1 · Components' },
  { id: 'pic-screens', name: 'Picture · Screens' }, { id: 'pic-dark', name: 'Picture · Dark mode' }, { id: 'pic-arabic', name: 'Picture · Arabic · RTL' }, { id: 'pic-components', name: 'Picture · Components' },
];

const stem = (row, id) => (row.prefix ? row.prefix + (id === 'home' ? 'Home' : META[id][0].replace(/^\d+[a-z]?-/, '')) : META[id][0]);
const VOID = new Set(['input', 'img', 'br', 'link', 'meta', 'hr']);
function balanced(file, html) {
  if (/undefined|NaN|\[object/.test(html)) throw new Error(`${file}: bad interpolation`);
  const stack = [];
  for (const mt of html.matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g)) {
    const [, close, tag, rest] = mt;
    if (VOID.has(tag) || rest.trimEnd().endsWith('/')) continue;
    if (!close) stack.push(tag);
    else if (stack.pop() !== tag) throw new Error(`${file}: unbalanced </${tag}>`);
  }
  if (stack.length) throw new Error(`${file}: unclosed <${stack.pop()}>`);
}

// Which file each screen id resolves to, per link group.
const groups = {};
ROWS.forEach((row, ri) => {
  row.gkey = row.group || 'row' + ri;
  groups[row.gkey] ??= {};
  for (const id of row.ids) if (screens[id]) groups[row.gkey][id] = stem(row, id) + '.dc.html';
});
for (const files of Object.values(groups)) if (files.sosIdle && !files.sos) files.sos = files.sosIdle;

const boards = {};
const order = [];
const notes = {};
const seen = new Set();
const emit = (file, html) => {
  if (seen.has(file)) throw new Error('Duplicate file: ' + file);
  seen.add(file);
  fs.writeFileSync(path.join(out, file), html);
  order.push(file);
};
ROWS.forEach((row, ri) => {
  const files = groups[row.gkey];
  const k = kit(row.theme || 'light', row.lang || 'en', (id) => files[id]);
  let col = 0;
  for (const id of row.ids) {
    const s = screens[id];
    if (!s) continue;
    const file = files[id];
    const r = s.render(k);
    const res = typeof r === 'string' ? { html: r } : r;
    const title = row.numbered ? META[id][1] : META[id][1].replace(/^\d+[a-z]? · /, '') + (row.lang ? ' · Arabic' : '') + (row.dark ? ' · dark' : '');
    balanced(file, res.html);
    emit(file, page({ title: s.title + (row.lang ? ' (Arabic)' : '') + (row.dark ? ' (dark)' : ''), lang: row.lang || 'en', body: res.html, logic: res.logic, props: res.props }));
    boards[file] = { x: col * PITCH, y: row.y, w: 390, h: 844, title, page: row.page, ...(res.interactive || row.numbered ? { is_interactive: true } : {}) };
    col += 1;
  }
  if (col > 1) notes['row' + ri] = { x: 0, y: row.y - 260, text: row.title, kind: 'title1', maxW: col * PITCH - 80, page: row.page };
});
for (const solo of SOLO) {
  const s = screens[solo.id];
  if (!s) continue;
  const res = s.render(kit(solo.theme, 'en', () => '#'));
  const file = solo.file + '.dc.html';
  balanced(file, res.html);
  emit(file, page({ title: s.title, body: res.html, logic: res.logic, props: res.props, w: s.w, h: s.h, bare: s.bare }));
  boards[file] = { x: solo.x, y: 0, w: s.w, h: s.h, title: solo.frame || s.frame, page: solo.page };
}

// Additive merge into the index: nothing that is already there is touched.
const indexPath = path.join(out, 'canvas.json');
const prev = fs.existsSync(indexPath) ? JSON.parse(fs.readFileSync(indexPath, 'utf8')) : null;
order.sort((a, b) => (a === 'Main.dc.html' ? -1 : b === 'Main.dc.html' ? 1 : 0));
const used = new Set(Object.values(boards).map((b) => b.page));
const fresh = { v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') }, title: 'Sanad — personal-safety app (EN + AR)', launch: { view: 'canvas', page: 'screens' }, pages: [], boards: {}, order: [], notes: {}, designSystems: [] };
const index = prev ? { ...prev, pages: [...prev.pages], boards: { ...prev.boards }, order: [...prev.order], notes: { ...prev.notes } } : fresh;
const added = [];
for (const p of PAGES) if (used.has(p.id) && !index.pages.some((q) => q.id === p.id)) index.pages.push(p);
for (const f of order) if (!(f in index.boards)) { index.boards[f] = boards[f]; index.order.push(f); added.push(f); }
for (const [id, n] of Object.entries(notes)) if (!(id in index.notes)) index.notes[id] = n;
fs.writeFileSync(indexPath, JSON.stringify(index, null, 1));
console.log(`${order.length} artboards built, ${added.length} new in the index`);
if (process.argv.includes('--list')) console.log(JSON.stringify([...added.map((f) => ({ as: 'project/' + f, path: path.join(out, f) })), { as: 'project/canvas.json', path: indexPath }]));
