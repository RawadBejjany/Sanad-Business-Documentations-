// Sanad canvas generator — tokens, icons, primitives and the artboard shell.
// Palette: "Option 4 – Premium Technology" (navy, blue, sky, red) on white.

export const THEMES = {
  light: {
    name: 'light',
    paper: '#FFFFFF', surf: '#FFFFFF', surf2: '#F8FAFC',
    line: '#DDE4EE', line2: '#C5CFDE', fieldLine: '#8792A8',
    ink: '#101D36', ink2: '#45526B', ink3: '#64708A',
    brand: '#2563EB', brandInk: '#2563EB', brandWash: '#EAF1FE', brandLine: '#B9CEF8',
    sky: '#38BDF8', skyInk: '#0369A1', skyWash: '#E6F6FE', skyLine: '#A9DDF9',
    signal: '#EF4444', signalDeep: '#C81E1E', signalInk: '#C81E1E', signalWash: '#FDECEC', signalLine: '#F3B4B4',
    amber: '#D98A1F', amberInk: '#96590A', amberWash: '#FBF0DC', amberLine: '#EBCF9C',
    zoneFill: 'rgba(56,189,248,0.16)', zoneEdge: '#2563EB',
    land: '#EEF1F5', water: '#D5E2EE', road: '#FFFFFF', park: '#E1EBE4', mapLabel: '#5F6B80',
    float: '0 2px 10px rgba(16,29,54,0.16)', sheet: '0 -4px 20px rgba(16,29,54,0.12)',
    navy: '#101D36', card: '#F8FAFC', safe: '#2563EB', safeInk: '#2563EB', safeWash: '#EAF1FE', safeLine: '#B9CEF8',
    zoneInk: '#0369A1', zoneWash: '#E6F6FE', zoneLine: '#A9DDF9', pair: 'dark', tokens: 'tech',
  },
  dark: {
    name: 'dark',
    paper: '#0A1222', surf: '#101D36', surf2: '#16243F',
    line: '#26354F', line2: '#34455F', fieldLine: '#5C6B87',
    ink: '#EEF2F8', ink2: '#B5C0D3', ink3: '#8593AD',
    brand: '#2563EB', brandInk: '#7FAAFF', brandWash: '#15264A', brandLine: '#27407A',
    sky: '#38BDF8', skyInk: '#6CCBF9', skyWash: '#0F2A3D', skyLine: '#17506E',
    signal: '#EF4444', signalDeep: '#C81E1E', signalInk: '#FF7A7A', signalWash: '#3A1A1F', signalLine: '#6B2A2E',
    amber: '#E3A24A', amberInk: '#E3A24A', amberWash: '#33281A', amberLine: '#5A4520',
    zoneFill: 'rgba(56,189,248,0.16)', zoneEdge: '#38BDF8',
    land: '#131D30', water: '#0A1220', road: '#1F2C44', park: '#14251F', mapLabel: '#8593AD',
    float: '0 2px 10px rgba(0,0,0,0.5)', sheet: '0 -4px 20px rgba(0,0,0,0.45)',
    navy: '#101D36', card: '#16243F', safe: '#2563EB', safeInk: '#7FAAFF', safeWash: '#15264A', safeLine: '#27407A',
    zoneInk: '#6CCBF9', zoneWash: '#0F2A3D', zoneLine: '#17506E', pair: 'dark', tokens: 'tech',
  },
  // "Option 1 – Trust & Protection": blue, teal, red, off-white, navy.
  trustLight: {
    name: 'trustLight',
    paper: '#F4F7FA', surf: '#FFFFFF', surf2: '#E9EEF4', card: '#FFFFFF',
    line: '#DAE1EA', line2: '#C2CBD8', fieldLine: '#8390A6',
    ink: '#18243A', ink2: '#465168', ink3: '#5E6A82', navy: '#18243A',
    brand: '#1565C0', brandInk: '#1565C0', brandWash: '#E5EEF9', brandLine: '#B4CCEA',
    sky: '#1565C0', skyInk: '#1565C0', skyWash: '#E5EEF9', skyLine: '#B4CCEA',
    safe: '#00A896', safeInk: '#00695C', safeWash: '#DFF4F0', safeLine: '#A3DCD2',
    signal: '#E53935', signalDeep: '#C62828', signalInk: '#C62828', signalWash: '#FDECEA', signalLine: '#F2B7B4',
    amber: '#D98A1F', amberInk: '#96590A', amberWash: '#FBF0DC', amberLine: '#EBCF9C',
    zoneFill: 'rgba(0,168,150,0.16)', zoneEdge: '#00796B', zoneInk: '#00695C', zoneWash: '#DFF4F0', zoneLine: '#A3DCD2',
    land: '#E7ECF2', water: '#D0DEEB', road: '#FFFFFF', park: '#DCE9E1', mapLabel: '#5A667D',
    float: '0 2px 10px rgba(24,36,58,0.16)', sheet: '0 -4px 20px rgba(24,36,58,0.12)',
    pair: 'trustDark', tokens: 'trust',
  },
  trustDark: {
    name: 'trustDark',
    paper: '#0E1626', surf: '#18243A', surf2: '#22304A', card: '#22304A',
    line: '#2C3A56', line2: '#3A4966', fieldLine: '#64728E',
    ink: '#EEF2F7', ink2: '#B6C0D1', ink3: '#909CB3', navy: '#18243A',
    brand: '#1565C0', brandInk: '#78AEEB', brandWash: '#15294A', brandLine: '#24457A',
    sky: '#4A90E2', skyInk: '#78AEEB', skyWash: '#15294A', skyLine: '#24457A',
    safe: '#00A896', safeInk: '#4DD0BE', safeWash: '#0D2E2D', safeLine: '#15524B',
    signal: '#E53935', signalDeep: '#C62828', signalInk: '#FF807A', signalWash: '#3A1B1D', signalLine: '#6B2B2D',
    amber: '#E3A24A', amberInk: '#E3A24A', amberWash: '#33281A', amberLine: '#5A4520',
    zoneFill: 'rgba(0,168,150,0.18)', zoneEdge: '#2EC4B2', zoneInk: '#4DD0BE', zoneWash: '#0D2E2D', zoneLine: '#15524B',
    land: '#141D30', water: '#0A101C', road: '#212D46', park: '#14271F', mapLabel: '#909CB3',
    float: '0 2px 10px rgba(0,0,0,0.5)', sheet: '0 -4px 20px rgba(0,0,0,0.45)',
    pair: 'trustDark', tokens: 'trust',
  },
  // Palette extracted from the user's picture: royal blue #012D9C, violet #671ED6, cyan #2DE4FC,
  // orange #EA8106, periwinkle #C2D6EE, sky #A2D2ED, pale cyan #EBFBFB, text #051622.
  picLight: {
    name: 'picLight',
    paper: '#F3F6FC', surf: '#FFFFFF', surf2: '#E6EEF8', card: '#FFFFFF',
    line: '#D7E1F0', line2: '#C2D6EE', fieldLine: '#7F8DAA',
    ink: '#051622', ink2: '#3E4B60', ink3: '#5A6780', navy: '#051622',
    brand: '#012D9C', brandInk: '#012D9C', brandWash: '#E3ECF8', brandLine: '#A2D2ED',
    sky: '#671ED6', skyInk: '#671ED6', skyWash: '#EFE8FB', skyLine: '#D2C0F4',
    safe: '#0E9BB8', safeInk: '#0A7189', safeWash: '#EBFBFB', safeLine: '#A8E6F2', cyan: '#2DE4FC',
    signal: '#E53935', signalDeep: '#C62828', signalInk: '#C62828', signalWash: '#FDECEA', signalLine: '#F2B7B4',
    amber: '#EA8106', amberInk: '#9A5200', amberWash: '#FDF0DD', amberLine: '#F3CF9D',
    zoneFill: 'rgba(45,228,252,0.22)', zoneEdge: '#0A7189', zoneInk: '#0A7189', zoneWash: '#EBFBFB', zoneLine: '#A8E6F2',
    land: '#E6ECF5', water: '#C2D6EE', road: '#FFFFFF', park: '#DCEAE6', mapLabel: '#56628A',
    float: '0 2px 10px rgba(5,22,34,0.16)', sheet: '0 -4px 20px rgba(5,22,34,0.12)',
    pair: 'picDark', tokens: 'pic',
  },
  picDark: {
    name: 'picDark',
    paper: '#050B24', surf: '#0B1740', surf2: '#12225A', card: '#12225A',
    line: '#1E2E66', line2: '#2A3D7D', fieldLine: '#5E6FA0',
    ink: '#EEF2FB', ink2: '#B9C3DC', ink3: '#8D9AB8', navy: '#051622',
    brand: '#1D4ED8', brandInk: '#8FB0FF', brandWash: '#10235C', brandLine: '#24418F',
    sky: '#9B6BF2', skyInk: '#B79CF7', skyWash: '#21144A', skyLine: '#3D2785',
    safe: '#2DE4FC', safeInk: '#2DE4FC', safeWash: '#082F3A', safeLine: '#0F5566', cyan: '#2DE4FC',
    signal: '#E53935', signalDeep: '#C62828', signalInk: '#FF807A', signalWash: '#3A1B1D', signalLine: '#6B2B2D',
    amber: '#F5A23C', amberInk: '#F5A23C', amberWash: '#33240F', amberLine: '#5C4217',
    zoneFill: 'rgba(45,228,252,0.16)', zoneEdge: '#2DE4FC', zoneInk: '#2DE4FC', zoneWash: '#082F3A', zoneLine: '#0F5566',
    land: '#0D1738', water: '#060B20', road: '#1A2756', park: '#0E2430', mapLabel: '#8D9AB8',
    float: '0 2px 10px rgba(0,0,0,0.5)', sheet: '0 -4px 20px rgba(0,0,0,0.45)',
    pair: 'picDark', tokens: 'pic',
  },
};

// Swatch rows for the component sheet: [token, role, light value, dark value].
export const TOKENS = {
  tech: (c, D) => [
    ['paper', 'background', c.paper, D.paper], ['surface-2', 'wells, disabled', c.surf2, D.surf2], ['line', 'hairlines', c.line, D.line],
    ['ink', 'text, navy', c.ink, D.ink], ['ink-2', 'secondary text', c.ink2, D.ink2], ['ink-3', 'tertiary text', c.ink3, D.ink3],
    ['blue', 'brand, primary, safe', c.brand, D.brandInk], ['blue-wash', 'selected, active', c.brandWash, D.brandWash],
    ['sky', 'info, zones, acknowledged', c.sky, D.sky], ['sky-ink', 'sky as text', c.skyInk, D.skyInk],
    ['signal', 'emergencies only', c.signal, D.signal], ['signal-deep', 'red text, small-text fills', c.signalDeep, D.signalInk],
    ['amber', 'countdown, stale, warnings', c.amber, D.amber], ['amber-ink', 'amber as text', c.amberInk, D.amberInk],
  ],
  trust: (c, D) => [
    ['paper', 'background, off-white', c.paper, D.paper], ['surface', 'sheets, inputs, cards', c.surf, D.surf], ['line', 'hairlines', c.line, D.line],
    ['ink', 'text, navy', c.ink, D.ink], ['ink-2', 'secondary text', c.ink2, D.ink2], ['ink-3', 'tertiary text', c.ink3, D.ink3],
    ['blue', 'brand, primary, info', c.brand, D.brandInk], ['blue-wash', 'selected, info banners', c.brandWash, D.brandWash],
    ['teal', 'safe: OK status, safe zones', c.safe, D.safe], ['teal-ink', 'teal as text', c.safeInk, D.safeInk],
    ['signal', 'emergencies only', c.signal, D.signal], ['signal-deep', 'red text, small-text fills', c.signalDeep, D.signalInk],
    ['amber', 'countdown, stale, warnings', c.amber, D.amber], ['amber-ink', 'amber as text', c.amberInk, D.amberInk],
  ],
  pic: (c, D) => [
    ['paper', 'background', c.paper, D.paper], ['surface', 'sheets, inputs, cards', c.surf, D.surf], ['line', 'hairlines', c.line, D.line],
    ['ink', 'text', c.ink, D.ink], ['ink-2', 'secondary text', c.ink2, D.ink2], ['ink-3', 'tertiary text', c.ink3, D.ink3],
    ['royal blue', 'brand, primary actions', c.brand, D.brand], ['periwinkle', 'borders, map water', c.line2, D.line2],
    ['violet', 'info, acknowledged', c.sky, D.sky],
    ['cyan', 'safe-zone fill, dark-mode status', c.cyan, D.cyan], ['cyan-deep', `OK status ring; text ${c.safeInk}`, c.safe, D.safe],
    ['orange', 'countdown, stale, warnings', c.amber, D.amber], ['orange-ink', 'orange as text', c.amberInk, D.amberInk],
    ['signal', 'emergencies only (added)', c.signal, D.signal], ['signal-deep', 'red text, small-text fills', c.signalDeep, D.signalInk],
  ],
};

export const APP_NAME = 'Sanad';
export const APP_NAME_AR = 'سند';
export const FONT = "'IBM Plex Sans','IBM Plex Sans Arabic',system-ui,sans-serif";
export const FONT_AR = "'IBM Plex Sans Arabic','IBM Plex Sans',system-ui,sans-serif";
const LH = { 12: 16, 13: 18, 15: 20, 17: 24, 20: 26, 24: 30, 32: 38, 44: 48 };

const dot = (x, y, r = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
const SPOKES = '<circle cx="12" cy="12" r="2.25"/><path d="M3.3 10.2c2.9-.8 5.1-.3 6.7.8M20.7 10.2c-2.9-.8-5.1-.3-6.7.8M12 14.25V21"/>';
const BELL = 'M5.25 9.75a6.75 6.75 0 0 1 13.5 0c0 3.4.75 5.4 1.4 6.5a.75.75 0 0 1-.65 1.25h-15a.75.75 0 0 1-.65-1.25c.65-1.1 1.4-3.1 1.4-6.5z';
// Drawn on Phosphor's 24px grid at regular weight (1.5 stroke, round joins); the *Fill glyphs stand in for the fill weight.
export const ICONS = {
  users: '<circle cx="9" cy="9" r="3.25"/><path d="M2.75 19.5a6.5 6.5 0 0 1 12.5 0M15.5 5.9a3.25 3.25 0 0 1 0 6.2M17.75 15a6.5 6.5 0 0 1 3.5 4.5"/>',
  usersFill: '<circle cx="9" cy="9" r="3.25" fill="currentColor"/><path d="M2.75 19.5a6.5 6.5 0 0 1 12.5 0z" fill="currentColor"/><path d="M15.5 5.9a3.25 3.25 0 0 1 0 6.2M17.75 15a6.5 6.5 0 0 1 3.5 4.5"/>',
  wheel: `<circle cx="12" cy="12" r="9"/>${SPOKES}`,
  wheelFill: (bg) => `<circle cx="12" cy="12" r="9" fill="currentColor"/><g stroke="${bg}">${SPOKES}</g>`,
  bell: `<path d="${BELL}M9 17.5v.75a3 3 0 0 0 6 0v-.75"/>`,
  bellFill: `<path d="${BELL}" fill="currentColor"/><path d="M9.5 20.25a2.7 2.7 0 0 0 5 0"/>`,
  user: '<circle cx="12" cy="8.25" r="4"/><path d="M4.5 20.25a8 8 0 0 1 15 0"/>',
  userFill: '<circle cx="12" cy="8.25" r="4" fill="currentColor"/><path d="M4.5 20.25a8 8 0 0 1 15 0z" fill="currentColor"/>',
  house: '<path d="M3.75 10.5 12 3.75l8.25 6.75v9a.75.75 0 0 1-.75.75h-5.25v-6h-4.5v6H4.5a.75.75 0 0 1-.75-.75z"/>',
  caretR: '<path d="m9 4.5 7.5 7.5L9 19.5"/>',
  caretD: '<path d="m4.5 9 7.5 7.5L19.5 9"/>',
  arrowL: '<path d="M20.25 12H3.75M10.5 5.25 3.75 12l6.75 6.75"/>',
  phone: '<path d="M14.6 14.1a.75.75 0 0 1 .7-.07l4.4 1.98a.75.75 0 0 1 .45.78 4.5 4.5 0 0 1-4.46 3.96A12.75 12.75 0 0 1 3 8a4.5 4.5 0 0 1 3.92-4.46.75.75 0 0 1 .78.45l1.98 4.42a.75.75 0 0 1-.06.7L7.6 11.5a.75.75 0 0 0-.05.74 9.1 9.1 0 0 0 4.2 4.18.75.75 0 0 0 .74-.06z"/>',
  nav: '<path d="M3.6 10.2 19.7 4a.3.3 0 0 1 .38.38L13.9 20.4a.3.3 0 0 1-.56.01L10.6 13.4 3.6 10.76a.3.3 0 0 1 0-.56z"/>',
  pin: '<path d="M12 21.75s7.5-5.6 7.5-12a7.5 7.5 0 0 0-15 0c0 6.4 7.5 12 7.5 12z"/><circle cx="12" cy="9.75" r="3"/>',
  shield: '<path d="M3.75 10.5V5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 .75.75v5.25c0 7.9-6.7 10.5-8 10.9a.7.7 0 0 1-.5 0c-1.3-.4-8-3-8-10.9z"/><path d="m8.25 12.75 2.25 2.25 5.25-5.25"/>',
  shieldFill: (bg) => `<path d="M3.75 10.5V5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 .75.75v5.25c0 7.9-6.7 10.5-8 10.9a.7.7 0 0 1-.5 0c-1.3-.4-8-3-8-10.9z" fill="currentColor"/><path stroke="${bg}" d="m8.25 12.75 2.25 2.25 5.25-5.25"/>`,
  warn: `<path d="M10.7 3.75 2.5 18a1.5 1.5 0 0 0 1.3 2.25h16.4A1.5 1.5 0 0 0 21.5 18L13.3 3.75a1.5 1.5 0 0 0-2.6 0zM12 9.75v4.5"/>${dot(12, 17.1)}`,
  info: `<circle cx="12" cy="12" r="9"/><path d="M11.25 11.25H12v5.25h.75"/>${dot(11.8, 7.9)}`,
  check: '<path d="m3.75 12.75 5.25 5.25L20.25 6.75"/>',
  x: '<path d="M18.75 5.25 5.25 18.75M5.25 5.25l13.5 13.5"/>',
  plus: '<path d="M3.75 12h16.5M12 3.75v16.5"/>',
  watch: '<circle cx="12" cy="12" r="6"/><path d="M12 9v3h2.6M8.6 7l.7-3.6a.75.75 0 0 1 .74-.6h3.92a.75.75 0 0 1 .74.6l.7 3.6M8.6 17l.7 3.6a.75.75 0 0 0 .74.6h3.92a.75.75 0 0 0 .74-.6l.7-3.6"/>',
  car: '<path d="M1.5 11.25h21M3.75 11.25l2.8-5.55a.75.75 0 0 1 .67-.45h9.56a.75.75 0 0 1 .67.45l2.8 5.55V18a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1-.75-.75v-1.5h-9V18a.75.75 0 0 1-.75.75H4.5a.75.75 0 0 1-.75-.75z"/>',
  mobile: '<rect x="6" y="2.25" width="12" height="19.5" rx="2.25"/><path d="M6 5.25h12M6 18.75h12"/>',
  qr: '<rect x="3.75" y="3.75" width="6" height="6" rx=".75"/><rect x="14.25" y="3.75" width="6" height="6" rx=".75"/><rect x="3.75" y="14.25" width="6" height="6" rx=".75"/><path d="M14.25 14.25v2.5M14.25 20.25h2.5v-3.5M17.25 14.25h3M20.25 17.25v3"/>',
  drag: [6, 12, 18].map((y) => dot(9, y, 1.1) + dot(15, y, 1.1)).join(''),
  camera: '<path d="M19.5 19.5h-15A1.5 1.5 0 0 1 3 18V7.5A1.5 1.5 0 0 1 4.5 6h3L9 3.75h6L16.5 6h3A1.5 1.5 0 0 1 21 7.5V18a1.5 1.5 0 0 1-1.5 1.5z"/><circle cx="12" cy="12.4" r="3.4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.3 2.5 3.4 5.5 3.4 9s-1.1 6.5-3.4 9c-2.3-2.5-3.4-5.5-3.4-9S9.7 5.5 12 3z"/>',
  lock: '<rect x="3.75" y="8.25" width="16.5" height="12" rx="1"/><path d="M8.25 8.25v-3a3.75 3.75 0 0 1 7.5 0v3"/>',
  exit: '<path d="M10.5 3.75h-6v16.5h6M10.5 12H21M17.25 8.25 21 12l-3.75 3.75"/>',
  enter: '<path d="M13.5 3.75h6v16.5h-6M3 12h10.5M9.75 8.25 13.5 12l-3.75 3.75"/>',
  medical: '<rect x="3" y="6" width="18" height="13.5" rx="1.5"/><path d="M8.25 6V4.5a1.5 1.5 0 0 1 1.5-1.5h4.5a1.5 1.5 0 0 1 1.5 1.5V6M12 9.75v6M9 12.75h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6.75V12h5.25"/>',
  locate: '<circle cx="12" cy="12" r="7.5"/><path d="M12 2.25v4.5M12 17.25v4.5M2.25 12h4.5M17.25 12h4.5"/>',
  briefcase: '<rect x="3" y="6.75" width="18" height="12.75" rx="1"/><path d="M8.25 6.75v-1.5a1.5 1.5 0 0 1 1.5-1.5h4.5a1.5 1.5 0 0 1 1.5 1.5v1.5M3 12.1c2.7 1.5 5.8 2.15 9 2.15s6.3-.65 9-2.15"/>',
  school: '<path d="M1.5 9 12 3.75 22.5 9 12 14.25z"/><path d="M5.25 10.9v5.35c1.5 1.6 4 2.5 6.75 2.5s5.25-.9 6.75-2.5V10.9M22.5 9v6"/>',
  siren: '<path d="M5.25 16.5v-3.75a6.75 6.75 0 0 1 13.5 0v3.75M4.5 16.5h15a.75.75 0 0 1 .75.75v3H3.75v-3a.75.75 0 0 1 .75-.75zM12 1.5V3M4.6 4.1l1 1M19.4 4.1l-1 1"/>',
  pulse: '<path d="M2.25 12H6l2.25-5.25 4.5 10.5L15 12h6.75"/>',
  pencil: '<path d="M8.7 20.25H4.5a.75.75 0 0 1-.75-.75v-4.2a.75.75 0 0 1 .22-.53L15.22 3.53a.75.75 0 0 1 1.06 0l4.19 4.19a.75.75 0 0 1 0 1.06zM12.75 6 18 11.25"/>',
  trash: '<path d="M20.25 5.25H3.75M9.75 9.75v6M14.25 9.75v6M18.75 5.25V19.5a.75.75 0 0 1-.75.75H6a.75.75 0 0 1-.75-.75V5.25M15.75 5.25v-1.5a1.5 1.5 0 0 0-1.5-1.5h-4.5a1.5 1.5 0 0 0-1.5 1.5v1.5"/>',
  eye: '<path d="M12 5.25C4.5 5.25 1.5 12 1.5 12s3 6.75 10.5 6.75S22.5 12 22.5 12s-3-6.75-10.5-6.75z"/><circle cx="12" cy="12" r="3.25"/>',
  copy: '<path d="M15.75 15.75h4.5v-12h-12v4.5"/><rect x="3.75" y="8.25" width="12" height="12" rx=".5"/>',
  chat: '<path d="M4.2 16.6a9 9 0 1 1 3.2 3.2l-3.2.9a.75.75 0 0 1-.92-.92z"/><path d="M9 10.5h6M9 13.5h6"/>',
  bluetooth: '<path d="m7.5 7.5 9 9-4.5 3.75V3.75l4.5 3.75-9 9"/>',
  signal: '<circle cx="12" cy="12" r="2.25"/><path d="M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 19A9.9 9.9 0 0 1 5 5M19 5a9.9 9.9 0 0 1 0 14"/>',
  battery: '<rect x="2.25" y="7.5" width="17.25" height="9" rx="1.5"/><path d="M22.5 10.5v3"/><rect x="4.5" y="9.75" width="9.5" height="4.5" rx=".5" fill="currentColor" stroke="none"/>',
  share: '<path d="M12 14.25V3M8.25 6.75 12 3l3.75 3.75M16.5 10.5h2.25a.75.75 0 0 1 .75.75v8.25a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75v-8.25a.75.75 0 0 1 .75-.75H7.5"/>',
};

const FONTS_LINK = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&amp;family=IBM+Plex+Sans:wght@400;500;600&amp;family=IBM+Plex+Sans+Arabic:wght@400;500;600&amp;display=swap">';
const BASE_CSS = `body{margin:0}
*{box-sizing:border-box}
a{color:inherit;text-decoration:none}a:hover{color:inherit}
button,input,select{font:inherit;color:inherit;margin:0}
button{cursor:pointer}
h1,h2,h3,p{margin:0}
.mono{font-family:'IBM Plex Mono',ui-monospace,Menlo,monospace;direction:ltr;unicode-bidi:isolate}
@keyframes sn-pulse{0%{transform:scale(1);opacity:.5}100%{transform:scale(2.6);opacity:0}}`;
const NO_LOGIC = 'class Component extends DCLogic {\nrenderVals() {\nreturn {};\n}\n}';

export function page({ title, lang = 'en', body, w = 390, h = 844, logic, props = {}, bare = false }) {
  const dp = JSON.stringify({ ...props, $preview: { width: w, height: h } }).replace(/&/g, '&amp;').replace(/'/g, '&#39;');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONTS_LINK}
<style>
${bare ? 'body{margin:0}' : BASE_CSS}
</style>
</helmet>
${body.trim()}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='${dp}'>
${logic || NO_LOGIC}
</script>
</body>
</html>
`;
}

export function kit(themeName, lang, resolve = () => '#', opts = {}) {
  const c = typeof themeName === 'string' ? THEMES[themeName] : themeName;
  const web = !!opts.web;
  const rtl = lang === 'ar';
  const L = (en, ar) => (rtl && ar != null ? ar : en);
  const m = (s, extra = '') => `<span class="mono"${extra ? ` style="${extra}"` : ''}>${s}</span>`;
  const t = (size, weight, color, extra = '') => `font-size:${size}px;line-height:${LH[size] || Math.round(size * 1.1)}px;font-weight:${weight};color:${color};${extra}`;
  const to = (id) => resolve(id) || '#';
  const ic = (name, color, size = 24, o = {}) => {
    const g = ICONS[name];
    if (!g) throw new Error('No icon: ' + name);
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="color:${color};flex:none;display:block${o.flip && rtl ? ';transform:scaleX(-1)' : ''}">${typeof g === 'function' ? g(o.bg || c.surf) : g}</svg>`;
  };
  const ring = { ok: c.safe, stale: c.amber, off: c.line2, countdown: c.amber, emergency: c.signal, ack: c.sky, resolved: c.line2 };
  const dotc = { ok: c.safe, stale: c.amber, off: c.ink3, countdown: c.amber, emergency: c.signal, ack: c.sky, resolved: c.ink2 };
  const sink = { ok: c.ink2, stale: c.amberInk, off: c.ink3, countdown: c.amberInk, emergency: c.signalInk, ack: c.skyInk, resolved: c.ink2 };
  const AV = { 28: 12, 32: 13, 40: 15, 44: 17, 48: 17, 56: 20, 64: 24, 96: 32 };

  // A block shown only in one state: a canvas <sc-if>, or a plain element the page script shows and hides.
  const cond = (flag, init, inner) => (web ? `<div data-show="${flag}"${init ? '' : ' hidden'}>${inner}</div>` : `<sc-if value="{{${flag}}}" hint-placeholder-val="{{ ${init} }}">${inner}</sc-if>`);
  const k = {
    c, rtl, lang, L, m, t, to, ic, ring, web, cond,
    screen: (inner, o = {}) => `<div dir="${rtl ? 'rtl' : 'ltr'}" lang="${lang}" style="width:390px;height:844px;position:relative;overflow:hidden;display:flex;flex-direction:column;background:${o.bg || c.paper};color:${c.ink};font-family:${rtl ? FONT_AR : FONT};font-size:15px;line-height:20px;-webkit-font-smoothing:antialiased">${inner}</div>`,
    safe: (h = 44) => `<div style="height:${h}px;flex:none"></div>`,
    nav: (title, o = {}) => `<div style="height:48px;flex:none;display:flex;align-items:center;gap:4px;padding-inline:${o.back === false ? '20px' : '8px'} 20px">${o.back === false ? '' : `<a href="${o.back || '#'}" aria-label="${L('Back', 'رجوع')}" style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center">${ic(o.close ? 'x' : 'arrowL', c.ink, 24, { flip: true })}</a>`}${title ? `<h1 style="flex:1;min-width:0;${t(17, 600, c.ink)}">${title}</h1>` : '<div style="flex:1"></div>'}${o.action || ''}</div>`,
    link: (label, href = '#', extra = '') => `<a href="${href}" style="${t(15, 500, c.brandInk)}${extra}">${label}</a>`,
    btn: (label, kind = 'primary', o = {}) => {
      const skin = {
        primary: `background:${c.brand};color:#FFFFFF;border:1px solid ${c.brand};`,
        secondary: `background:${c.surf};color:${c.ink};border:1px solid ${c.line2};`,
        destructive: `background:transparent;color:${c.signalInk};border:1px solid ${c.signalInk};`,
        disabled: `background:${c.surf2};color:${c.ink3};border:1px solid ${c.line};`,
        ghost: `background:transparent;color:${c.brandInk};border:1px solid transparent;`,
      }[kind];
      const icol = { primary: '#FFFFFF', destructive: c.signalInk, ghost: c.brandInk, disabled: c.ink3 }[kind] || c.ink;
      const st = `height:${o.h || 52}px;flex:${o.flex || 'none'};display:flex;align-items:center;justify-content:center;gap:8px;border-radius:8px;padding:0 16px;font-size:17px;line-height:24px;font-weight:500;${skin}${o.style || ''}`;
      const inner = `${o.icon ? ic(o.icon, icol, 20, { flip: o.flip }) : ''}<span>${label}</span>`;
      return o.to ? `<a href="${o.to}" style="${st}">${inner}</a>` : `<button type="button"${kind === 'disabled' ? ' disabled' : ''}${o.attrs ? ' ' + o.attrs : ''} style="${st}">${inner}</button>`;
    },
    input: (value, o = {}) => `<input type="${o.type || 'text'}" value="${value}"${o.mono ? ' class="mono"' : ''}${o.label ? ` aria-label="${o.label}"` : ''} style="height:52px;width:100%;border-radius:8px;border:${o.focus ? `2px solid ${c.brand}` : `1px solid ${c.fieldLine}`};background:${c.surf};padding:0 14px;font-size:17px;color:${c.ink};${o.style || ''}">`,
    field: (label, control, o = {}) => `<label style="display:flex;flex-direction:column;gap:6px;${o.style || ''}"><span style="${t(13, 500, c.ink2)}">${label}</span>${control}${o.hint ? `<span style="${t(13, 400, c.ink3)}">${o.hint}</span>` : ''}</label>`,
    phone: (number, o = {}) => `<div dir="ltr" style="display:flex;height:52px;border-radius:8px;border:${o.focus ? `2px solid ${c.brand}` : `1px solid ${c.fieldLine}`};background:${c.surf};overflow:hidden"><span class="mono" style="display:flex;align-items:center;padding:0 12px;background:${c.surf2};border-right:1px solid ${c.line};font-size:17px;color:${c.ink2}">+961</span><input type="tel" value="${number}" class="mono" style="flex:1;min-width:0;border:0;outline:none;background:transparent;padding:0 12px;font-size:17px;color:${c.ink}"></div>`,
    select: (options, o = {}) => `<select style="height:52px;width:100%;border-radius:8px;border:1px solid ${c.fieldLine};background:${c.surf};padding:0 12px;font-size:17px;color:${c.ink}">${options.map((x) => `<option>${x}</option>`).join('')}</select>`,
    toggle: (on, label) => `<button type="button" role="switch" aria-checked="${on}" aria-label="${label}" style="width:48px;height:28px;flex:none;border-radius:14px;border:1px solid ${on ? c.brand : c.fieldLine};background:${on ? c.brand : c.surf2};padding:0;position:relative"><span style="position:absolute;top:2px;inset-inline-start:${on ? 22 : 2}px;width:22px;height:22px;border-radius:50%;background:${on ? '#FFFFFF' : c.ink3}"></span></button>`,
    avatar: (ch, kind = 'ok', size = 40) => `<div style="width:${size}px;height:${size}px;flex:none;border-radius:50%;border:3px solid ${ring[kind]};background:${c.surf2};display:flex;align-items:center;justify-content:center;font-size:${AV[size] || 15}px;line-height:1;font-weight:600;color:${kind === 'off' ? c.ink3 : c.ink}">${ch}</div>`,
    status: (kind, html, extra = '') => `<div style="display:flex;align-items:center;gap:6px;${t(13, kind === 'emergency' ? 600 : kind === 'countdown' ? 500 : 400, sink[kind])}${extra}"><span aria-hidden="true" style="width:8px;height:8px;flex:none;border-radius:50%;${kind === 'off' || kind === 'resolved' ? `border:1.5px solid ${dotc[kind]}` : `background:${dotc[kind]}`}"></span><span>${html}</span></div>`,
    memberRow: (p, href) => `<a href="${href || '#'}" style="display:flex;align-items:center;gap:12px;height:56px;flex:none;padding:0 20px;border-top:1px solid ${c.line}">${k.avatar(p.ch, p.kind)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${p.name}</div>${k.status(p.kind, p.status)}</div><span class="mono" style="${t(12, 400, c.ink3)}">${p.bat}</span>${ic('caretR', c.ink3, 16, { flip: true })}</a>`,
    row: (inner, o = {}) => { const tag = o.to ? 'a' : 'div'; return `<${tag}${o.to ? ` href="${o.to}"` : ''} style="display:flex;align-items:center;gap:12px;min-height:${o.h || 52}px;flex:none;padding:${o.pad || '0 20px'};${o.first ? '' : `border-top:1px solid ${c.line};`}${o.style || ''}">${inner}</${tag}>`; },
    sec: (title, o = {}) => `<div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex:none;padding:${o.pad || '20px 20px 8px'}"><h2 style="${t(13, 600, c.ink2)}">${title}</h2>${o.action || ''}</div>`,
    grabber: () => `<div aria-hidden="true" style="width:36px;height:4px;flex:none;border-radius:2px;background:${c.line2};margin:8px auto 4px"></div>`,
    banner: (kind, title, body = '', o = {}) => {
      const s = {
        info: [c.skyWash, c.skyLine, c.skyInk, 'info', c.ink, c.ink2],
        ack: [c.skyWash, c.skyLine, c.skyInk, 'check', c.ink, c.ink2],
        warning: [c.amberWash, c.amberLine, c.amberInk, 'warn', c.ink, c.ink2],
        emergency: [c.signalDeep, c.signalDeep, '#FFFFFF', 'warn', '#FFFFFF', '#FFFFFF'],
      }[kind];
      return `<div role="${kind === 'emergency' ? 'alert' : 'status'}" style="display:flex;align-items:flex-start;gap:10px;flex:none;padding:12px;border-radius:8px;background:${s[0]};border:1px solid ${s[1]};${o.style || ''}">${ic(o.icon || s[3], s[2], 20)}<div style="flex:1;min-width:0"><div style="${t(15, 500, s[4])}">${title}</div>${body ? `<div style="margin-top:2px;${t(13, 400, s[5])}">${body}</div>` : ''}</div>${o.trail || ''}</div>`;
    },
    map: (w, h, o = {}) => {
      const lab = (x, y, en, ar) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="500"${rtl ? '' : ' letter-spacing="0.6"'} fill="${c.mapLabel}">${rtl ? ar : en.toUpperCase()}</text>`;
      return `<svg width="${w}" height="${h}" viewBox="${o.vb || `0 0 ${w} ${h}`}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${L('Map of Beirut', 'خريطة بيروت')}" style="position:absolute;left:0;top:0;display:block"><rect x="-200" y="-200" width="800" height="1100" fill="${c.land}"/><path d="M-200-200H600V52C520 44 430 62 390 58C352 50 330 74 296 70C262 66 246 40 208 46C168 52 150 84 112 88C78 92 60 120 46 160C34 196 30 250 0 262C-60 280-120 300-200 310Z" fill="${c.water}"/><path d="M262 318l44-14 12 40-40 16z" fill="${c.park}"/><rect x="138" y="196" width="26" height="20" rx="3" fill="${c.park}"/><g fill="none" stroke="${c.road}" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2.5" d="M100 120 130 318M150 104 176 300M262 70 270 276M322 96 316 258M40 388 200 362M252 330 262 440M300 292 330 420M120 330 130 462M62 250 200 262M240 200 400 178M90 400 100 470M330 180 400 150M344 250 360 420M176 300 150 470"/><path stroke-width="6" d="M600 96C350 80 326 100 296 96C262 92 244 68 210 74C176 80 156 108 120 114C92 119 78 140 66 172C54 206 50 262 28 300C14 324-40 340-200 352M-200 334C60 318 120 322 180 300C240 278 300 262 600 236M214 76C220 150 208 230 222 300C232 350 226 440 236 900M222 300C280 330 330 380 600 470M-200 480C90 452 170 462 236 440"/></g>${lab(52, 214, 'Hamra', 'الحمرا')}${lab(322, 312, 'Achrafieh', 'الأشرفية')}${lab(64, 372, 'Verdun', 'فردان')}${lab(292, 404, 'Badaro', 'بدارو')}${lab(336, 130, 'Mar Mikhael', 'مار مخايل')}${lab(196, 150, 'Downtown', 'وسط بيروت')}</svg>`;
    },
    marker: (x, y, ch, kind, o = {}) => `${kind === 'emergency' ? `<span aria-hidden="true" style="position:absolute;left:${x - 20}px;top:${y - 20}px;width:40px;height:40px;border-radius:50%;background:${c.signal};animation:sn-pulse 1.6s ease-out infinite"></span>` : ''}<a href="${o.to || '#'}" aria-label="${o.label || ch}" style="position:absolute;left:${x - 20}px;top:${y - 20}px;width:40px;height:40px;border-radius:50%;border:3px solid ${ring[kind]};background:${c.surf};display:flex;align-items:center;justify-content:center;font-size:15px;line-height:1;font-weight:600;color:${c.ink};box-shadow:${c.float}">${ch}</a>`,
    zone: (x, y, r, label) => `<div aria-hidden="true" style="position:absolute;left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${c.zoneFill};border:1.5px dashed ${c.zoneEdge}"></div>${label ? `<span style="position:absolute;left:${x}px;top:${y - r - 10}px;transform:translate(-50%,-50%);padding:1px 6px;border-radius:4px;background:${c.surf};border:1px solid ${c.line};white-space:nowrap;${t(12, 500, c.zoneInk)}">${label}</span>` : ''}`,
    meDot: (x, y) => `<span role="img" aria-label="${L('You', 'أنت')}" style="position:absolute;left:${x - 9}px;top:${y - 9}px;width:18px;height:18px;border-radius:50%;background:${c.brand};border:3px solid #FFFFFF;box-shadow:${c.float}"></span>`,
    wordmark: (size = 17, tone) => web ? `<span style="display:inline-block;white-space:nowrap;font-weight:600;letter-spacing:${rtl ? '0' : '-0.01em'};line-height:1.3;font-size:${size}px;color:${tone || c.ink}">${rtl ? APP_NAME_AR : APP_NAME}</span>` : `<dc-import name="Wordmark" tone="${tone || c.ink}" size="${size}"${rtl ? ' ar="{{ true }}"' : ''} hint-size="${Math.round(size * 3.2)}px,${Math.round(size * 1.3)}px"></dc-import>`,
    tabbar: (active) => {
      // Launch order: personal safety and driving first; family is still one tap away. Alert history lives under Safety and Me.
      const tabs = [['safety', 'shield', L('Safety', 'الأمان'), 'safety'], ['drive', 'wheel', L('Drive', 'القيادة'), 'drive'], null, ['family', 'users', L('Family', 'العائلة'), 'home'], ['me', 'user', L('Me', 'حسابي'), 'me']];
      return `<nav aria-label="${L('Main', 'التنقل الرئيسي')}" style="height:86px;flex:none;display:flex;align-items:flex-start;padding:8px 8px 0;background:${c.surf};border-top:1px solid ${c.line}">${tabs.map((tb) => {
        if (!tb) return `<a href="${to('sos')}" aria-label="${L('SOS. Opens the emergency button', 'SOS. يفتح زر الطوارئ')}" style="width:76px;height:52px;flex:none;margin:0 4px;display:flex;align-items:center;justify-content:center;border-radius:8px;background:${c.signal};color:#FFFFFF;font-size:24px;line-height:30px;font-weight:600;letter-spacing:0.04em"><span class="mono">SOS</span></a>`;
        const on = tb[0] === active; const col = on ? c.brandInk : c.ink2;
        return `<a href="${to(tb[3])}"${on ? ' aria-current="page"' : ''} style="flex:1;height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;${t(12, on ? 600 : 400, col)}">${ic(tb[1] + (on ? 'Fill' : ''), col)}<span>${tb[2]}</span></a>`;
      }).join('')}</nav>`;
    },
    family: () => [
      { id: 'maya', ch: L('M', 'م'), name: L('Maya Haddad', 'مايا حداد'), first: L('Maya', 'مايا'), role: 'parent', kind: 'ok', status: L(`At Work · updated ${m('2 min')} ago`, `في العمل · آخر تحديث منذ ${m('2')} د`), bat: '82%', x: 104, y: 262 },
      { id: 'georges', ch: L('G', 'ج'), name: L('Georges Haddad', 'جورج حداد'), first: L('Georges', 'جورج'), role: 'member', kind: 'ok', status: L(`At Home · updated ${m('2 min')} ago`, `في المنزل · آخر تحديث منذ ${m('2')} د`), bat: '64%', x: 290, y: 250 },
      { id: 'lea', ch: L('L', 'ل'), name: L('Lea Haddad', 'ليا حداد'), first: L('Lea', 'ليا'), role: 'member', kind: 'ok', status: L(`At School · updated ${m('4 min')} ago`, `في المدرسة · آخر تحديث منذ ${m('4')} د`), bat: '47%', x: 170, y: 352 },
      { id: 'sami', ch: L('S', 'س'), name: L('Sami Haddad', 'سامي حداد'), first: L('Sami', 'سامي'), role: 'member', kind: 'stale', status: L(`Last seen ${m('42 min')} ago`, `آخر ظهور منذ ${m('42')} د`), bat: '18%', x: 330, y: 350 },
      { id: 'nadia', ch: L('N', 'ن'), name: L('Nadia Haddad', 'ناديا حداد'), first: L('Nadia', 'ناديا'), role: 'member', kind: 'off', status: L('Location sharing is off', 'مشاركة الموقع متوقفة'), bat: '—' },
    ],
  };
  return k;
}
