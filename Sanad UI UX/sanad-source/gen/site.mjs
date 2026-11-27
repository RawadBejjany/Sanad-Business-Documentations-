// Builds one stand-alone website per colour version: a clickable phone, every screen, and the component sheet.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { THEMES, kit, FONT, APP_NAME } from './core.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.resolve(here, '../sites');
const screens = {};
for (const f of fs.readdirSync(here).filter((f) => /^s\d.*\.mjs$/.test(f)).sort()) {
  Object.assign(screens, (await import(pathToFileURL(path.join(here, f)).href)).default);
}

// id -> [route in the address bar, title]
const S = {
  lang: ['language', 'Language'], phone: ['phone', 'Phone number'], code: ['code', 'SMS code'], profile: ['profile', 'Name and photo'],
  useFor: ['use-for', 'What Sanad is for'], medical: ['medical', 'Medical info'], contact: ['contact', 'Emergency contact'],
  permLocation: ['location', 'Permission: location'], permNotify: ['notifications', 'Permission: notifications'], permMotion: ['motion', 'Permission: motion'],
  safety: ['safety', 'Safety home'], checkin: ['check-in', 'Check-in timer'], checkinActive: ['check-in-running', 'Check-in, running'],
  checkinDue: ['check-in-due', 'Check-in missed, countdown'], shareLive: ['share-live', 'Share live location'], sosSettings: ['alert-ways', 'Ways to raise an alert'],
  sos: ['sos', 'SOS (press and hold)'], sosFilling: ['sos-filling', 'SOS, filling'], sosSent: ['sos-sent', 'SOS, triggered'], soloSos: ['sos-alerted', 'SOS, contacts alerted'],
  contactView: ['contact-view', 'What your contact sees'],
  drive: ['drive', 'Drive'], driveActive: ['driving', 'Driving, protected'], driveSettings: ['crash-settings', 'Crash detection settings'],
  countdown: ['countdown', 'Crash detected, countdown'], crashSent: ['crash-alerted', 'Crash, contacts alerted'],
  home: ['home', 'Family map'], member: ['member', 'Member detail'], family: ['family', 'Family management'], invite: ['invite', 'Invite'],
  sharing: ['sharing', 'Who can see my location'], zones: ['zones', 'Safe zones'], zoneEdit: ['zone-editor', 'Zone editor'],
  emSelf: ['emergency-self', 'Emergency, family alerted (you)'], emFamily: ['emergency-family', 'Emergency, received by family'],
  elder: ['elder', 'Elderly care, caregiver view'], elderHome: ['elder-simple', 'Simple mode on their phone'],
  alerts: ['alerts', 'Alerts history'], contacts: ['contacts', 'Emergency contacts'], contactEdit: ['contact-edit', 'Edit contact'],
  devices: ['devices', 'Devices'], pair: ['pair', 'Pair a device'], me: ['me', 'Me'],
};
// The four modules. Personal safety and Car accident are the launch modules, so they come first.
const GROUPS = [
  ['Onboarding', ['lang', 'phone', 'code', 'profile', 'useFor', 'medical', 'contact', 'permLocation', 'permNotify', 'permMotion']],
  ['1 · Personal safety (launch)', ['safety', 'checkin', 'checkinActive', 'checkinDue', 'shareLive', 'sosSettings', 'sos', 'sosFilling', 'sosSent', 'soloSos', 'contactView']],
  ['2 · Car accident (launch)', ['drive', 'driveActive', 'driveSettings', 'countdown', 'crashSent']],
  ['3 · Family', ['home', 'member', 'family', 'invite', 'sharing', 'zones', 'zoneEdit', 'emSelf']],
  ['4 · Elderly care', ['elder', 'elderHome', 'emFamily']],
  ['Shared: history, contacts, devices, settings', ['alerts', 'contacts', 'contactEdit', 'devices', 'pair', 'me']],
];
const AR_GROUPS = [['Arabic, right to left', ['phone', 'safety', 'checkinActive', 'sos', 'soloSos', 'driveActive', 'countdown', 'crashSent', 'home', 'member', 'emFamily', 'elderHome']]];
const START = 'safety';

const PALS = [
  { key: 'option-4', label: 'Option 4', light: 'light', dark: 'dark', dots: ['#101D36', '#2563EB', '#38BDF8'],
    swatches: [['Navy', '#101D36'], ['Blue', '#2563EB'], ['Sky', '#38BDF8'], ['Red', '#EF4444'], ['Off-white', '#F8FAFC']] },
  { key: 'option-1', label: 'Option 1', light: 'trustLight', dark: 'trustDark', dots: ['#1565C0', '#00A896', '#E53935'],
    swatches: [['Blue', '#1565C0'], ['Teal', '#00A896'], ['Red', '#E53935'], ['Off-white', '#F4F7FA'], ['Navy', '#18243A']] },
  { key: 'picture', label: 'Picture', light: 'picLight', dark: 'picDark', dots: ['#012D9C', '#671ED6', '#2DE4FC'],
    swatches: [['Royal blue', '#012D9C'], ['Violet', '#671ED6'], ['Cyan', '#2DE4FC'], ['Orange', '#EA8106'], ['Periwinkle', '#C2D6EE']] },
];

const SKIP = new Set(['name', 'pair', 'tokens']);
const cssVars = (t) => Object.entries(t).filter(([k]) => !SKIP.has(k)).map(([k, v]) => `--${k}:${v};`).join('');
const asVars = (t) => Object.fromEntries(Object.entries(t).map(([k, v]) => [k, SKIP.has(k) ? v : `var(--${k})`]));

const VOID = new Set(['input', 'img', 'br', 'link', 'meta', 'hr']);
function check(name, html) {
  if (/undefined|NaN|\[object|\{\{|<sc-if|<dc-import/.test(html)) throw new Error(`${name}: canvas-only markup or a bad value in web output`);
  const stack = [];
  for (const mt of html.matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/g)) {
    const [, close, tag, rest] = mt;
    if (VOID.has(tag) || rest.trimEnd().endsWith('/')) continue;
    if (!close) stack.push(tag);
    else if (stack.pop() !== tag) throw new Error(`${name}: unbalanced </${tag}>`);
  }
  if (stack.length) throw new Error(`${name}: unclosed <${stack.pop()}>`);
}
const withIds = (html, prefix) => { let n = 0; return html.replace(/<(input|select|button)\b/g, (mt, tag) => `<${tag} id="${prefix}-${++n}"`); };

function renderSet(theme, lang, groups) {
  const ids = [...new Set(groups.flatMap((g) => g[1]))];
  const routes = Object.fromEntries(ids.map((id) => [id, '#' + S[id][0]]));
  const k = kit(theme, lang, (id) => routes[id], { web: true });
  const out = {};
  for (const id of ids) {
    const r = screens[id].render(k);
    const html = typeof r === 'string' ? r : r.html;
    check(`${lang}/${id}`, html);
    out[id] = withIds(html, `c-${lang}-${S[id][0]}`);
  }
  return out;
}

const css = fs.readFileSync(path.join(here, 'site.css'), 'utf8');
const client = fs.readFileSync(path.join(here, 'site-client.js'), 'utf8');
const nav = (groups) => groups.map(([label, ids]) => [label, ids.map((id) => S[id])]);
const NAV = JSON.stringify({ en: nav(GROUPS), ar: nav(AR_GROUPS) });

// Every colour is a CSS variable, so the same screens serve all three palettes in light and dark.
const block = (t, isDark) => `${cssVars(t)}--page:${isDark ? t.paper : t.surf2};--bezel:${isDark ? t.line2 : t.ink};color-scheme:${isDark ? 'dark' : 'light'};`;
let tokens = `:root{${block(THEMES[PALS[0].light], false)}--font:${FONT};--mono:'IBM Plex Mono',ui-monospace,Menlo,monospace;--s:1;--t:.5}\n`;
let shown = '';
PALS.forEach((pal, i) => {
  const sel = i === 0 ? ':root' : `:root[data-pal="${pal.key}"]`;
  const dark = block(THEMES[pal.dark], true);
  if (i > 0) tokens += `${sel}{${block(THEMES[pal.light], false)}}\n`;
  tokens += `@media (prefers-color-scheme:dark){${sel}:not([data-theme="light"]):not([data-app="light"]){${dark}}}\n${sel}[data-theme="dark"]:not([data-app="light"]){${dark}}\n${sel}[data-app="dark"]{${dark}}\n`;
  shown += `:root[data-pal="${pal.key}"] .sw[data-for="${pal.key}"]{display:flex}:root[data-pal="${pal.key}"] .sheet-scroll[data-for="${pal.key}"]{display:block}\n`;
});

const proxy = asVars(THEMES.light);
const en = renderSet(proxy, 'en', GROUPS);
const ar = renderSet(proxy, 'ar', AR_GROUPS);
const sheets = PALS.map((pal) => {
  const sheet = screens.components.render(kit(THEMES[pal.light], 'en', () => '#', { web: true })).html;
  check('components ' + pal.key, sheet);
  return `<div class="sheet-scroll" data-for="${pal.key}"><div class="scr">${withIds(sheet, 'k-' + pal.key)}</div></div>`;
}).join('\n');

const thumb = (id, lang, html) => `<div class="thumb" data-id="${S[id][0]}" data-l="${lang}"><div class="mini" inert aria-hidden="true"><div class="scr">${html}</div></div><a class="open" href="#${S[id][0]}" aria-label="Open ${S[id][1]} in the phone"></a><span class="cap">${S[id][1]}</span></div>`;
const wall = (groups, set, lang) => groups.map(([label, ids]) => `<div class="group" data-lang="${lang}"><h3 class="label">${label}</h3><div class="grid">\n${ids.map((id) => thumb(id, lang, set[id])).join('\n')}\n</div></div>`).join('\n');
const list = (groups, lang) => groups.map(([label, ids]) => `<div data-lang="${lang}"><h3 class="label">${label}</h3>${ids.map((id) => `<a href="#${S[id][0]}" data-id="${S[id][0]}">${S[id][1]}</a>`).join('')}</div>`).join('\n');
const options = GROUPS.map(([label, ids]) => `<optgroup label="${label}">${ids.map((id) => `<option value="${S[id][0]}"${id === START ? ' selected' : ''}>${S[id][1]}</option>`).join('')}</optgroup>`).join('');
const palButtons = PALS.map((pal, i) => `<button type="button" id="pal-${pal.key}" data-pal="${pal.key}" aria-pressed="${i === 0}"><span class="dots" aria-hidden="true">${pal.dots.map((d) => `<i style="background:${d}"></i>`).join('')}</span>${pal.label}</button>`).join('');
const swatchLists = PALS.map((pal) => `<ul class="sw" data-for="${pal.key}" aria-label="${pal.label} colours">${pal.swatches.map(([n, hex]) => `<li><i style="background:${hex}"></i><span>${n} <span class="mono">${hex}</span></span></li>`).join('')}</ul>`).join('\n');

const html = `<!DOCTYPE html>
<html lang="en" data-lang="en" data-pal="${PALS[0].key}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sanad prototype</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&amp;family=IBM+Plex+Sans:wght@400;500;600&amp;family=IBM+Plex+Sans+Arabic:wght@400;500;600&amp;display=swap">
<style>
/* Layout: a sticky bar with the three colour-version buttons; a phone you can click through beside its screen list; then every screen as a wall of small frames; then the component sheet. */
${tokens}${shown}${css}</style>
</head>
<body>
<header class="bar">
<div class="id"><b>${APP_NAME}</b><span>Four modules · three colour versions</span></div>
<div class="seg pal" role="group" aria-label="Colour version">${palButtons}</div>
<div class="ctl">
<div class="seg" role="group" aria-label="Theme"><button type="button" id="theme-light" aria-pressed="true">Light</button><button type="button" id="theme-dark" aria-pressed="false">Dark</button></div>
<div class="seg" role="group" aria-label="Language"><button type="button" id="lang-en" aria-pressed="true">English</button><button type="button" id="lang-ar" aria-pressed="false" lang="ar">العربية</button></div>
</div>
${swatchLists}
</header>
<main>
<section class="try" id="prototype">
<div class="side">
<div><h1>Click through the app</h1><p class="lead">Four modules: Personal safety and Car accident (the launch), then Family and Elderly care. Switch colour version with the buttons at the top. The phone works: tabs, buttons, switches and the SOS press-and-hold.</p></div>
<label class="pick" for="screen-pick">Screen<select id="screen-pick">${options}</select></label>
<nav class="list" aria-label="Screens">
${list(GROUPS, 'en')}
${list(AR_GROUPS, 'ar')}
</nav>
<p class="note" data-lang="ar">Arabic is drawn for these key screens. Switch back to English for the rest.</p>
</div>
<div class="stage"><div class="phone-wrap"><div class="phone"><div class="scr" id="stage"></div></div></div><p class="now" id="now" aria-live="polite">${S[START][1]}</p></div>
</section>
<section class="wall" id="all-screens">
<div><h2>Every screen</h2><p class="lead">Select any one to open it in the phone above.</p></div>
${wall(GROUPS, en, 'en')}
${wall(AR_GROUPS, ar, 'ar')}
</section>
<section class="sheet" id="components">
<div><h2>Components</h2><p class="lead">Colours, type and the parts the screens are built from, for the version you have selected. Shown in the light theme.</p></div>
${sheets}
</section>
</main>
<script>
${client.replace('__NAV__', NAV).replace('__PALS__', JSON.stringify(PALS.map((p) => p.key)))}</script>
</body>
</html>
`;
const dir = path.join(outRoot, 'all');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log('all', (html.length / 1024).toFixed(0) + ' KB');
