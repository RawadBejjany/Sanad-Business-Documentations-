// Component sheet: tokens and the parts the screens are built from.
import { THEMES, TOKENS, FONT, FONT_AR } from './core.mjs';

export default {
  components: {
    file: 'Components', frame: 'Component sheet', title: 'Component sheet', w: 1440, h: 1720,
    render(k) {
      const { c, t, m, ic } = k;
      const D = THEMES[c.pair];
      const S = (title, inner, note) => `<section style="display:flex;flex-direction:column;gap:12px;padding-top:12px;border-top:1px solid ${c.line}"><div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px"><h2 style="${t(13, 600, c.ink2)}">${title}</h2>${note ? `<span style="${t(12, 400, c.ink3)}">${note}</span>` : ''}</div>${inner}</section>`;
      const sw = (hex) => `<span aria-hidden="true" style="width:32px;height:32px;flex:none;border-radius:8px;background:${hex};border:1px solid ${c.line2}"></span>`;
      const tok = (name, role, a, b) => `<div style="display:flex;align-items:center;gap:10px;height:40px">${sw(a)}${sw(b)}<div style="flex:1;min-width:0"><div style="${t(13, 600, c.ink)}">${name}<span style="${t(13, 400, c.ink3)}"> · ${role}</span></div>${m(`${a} / ${b}`, `display:block;${t(12, 400, c.ink2)}`)}</div></div>`;
      const colours = TOKENS[c.tokens](c, D).map((x) => tok(...x)).join('');
      const type = [[44, 600, 'Display 44'], [32, 600, 'Title 32'], [24, 600, 'Heading 24'], [20, 600, 'Subheading 20'], [17, 500, 'Button and nav 17'], [15, 400, 'Body 15'], [13, 400, 'Secondary 13'], [12, 400, 'Caption 12']].map(([s, w, label]) => `<div style="${t(s, w, c.ink)}">${label}</div>`).join('');
      const statusRow = (label, kind, html) => `<div style="display:flex;align-items:center;gap:12px"><span style="width:92px;flex:none;${t(13, 400, c.ink3)}">${label}</span>${k.status(kind, html)}</div>`;
      const av = (kind, label) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${k.avatar('M', kind)}<span style="${t(12, 400, c.ink3)}">${label}</span></div>`;
      const fam = k.family();
      const mini = (pct, label) => `<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><div style="position:relative;width:112px;height:112px"><svg width="112" height="112" viewBox="0 0 112 112" aria-hidden="true" style="position:absolute;left:0;top:0;transform:rotate(-90deg)"><circle cx="56" cy="56" r="52" fill="none" stroke="${c.signalWash}" stroke-width="6"/><circle cx="56" cy="56" r="52" fill="none" stroke="${c.signal}" stroke-width="6" stroke-dasharray="326.7" style="stroke-dashoffset:${(326.7 * (1 - pct)).toFixed(1)}px"/></svg><div style="position:absolute;left:14px;top:14px;width:84px;height:84px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:${c.signal};font-size:24px;line-height:30px;font-weight:600;letter-spacing:0.06em;color:#FFFFFF">SOS</div></div><span style="${t(13, 400, c.ink2)}">${label}</span></div>`;
      const code = '482913'.split('').map((d, i) => `<input type="text" value="${d}" aria-label="Digit ${i + 1}" class="mono" style="width:44px;height:48px;padding:0;text-align:center;border-radius:8px;border:${i === 5 ? `2px solid ${c.brand}` : `1px solid ${c.fieldLine}`};background:${c.surf};font-size:20px;font-weight:500;color:${c.ink}">`).join('');

      const col1 = `${S('Colour', `<div>${colours}</div>`, 'light / dark')}
${S('Type', `<div style="display:flex;flex-direction:column;gap:10px">${type}</div>${m('14:02 · 0:30 · 82% · +961 70 123 456', `display:block;${t(15, 400, c.ink)}`)}<div lang="ar" dir="rtl" style="font-family:${FONT_AR};${t(20, 500, c.ink)}">الأمان الشخصي لك ولعائلتك</div>`, 'IBM Plex Sans, Sans Arabic, Mono')}
${S('Banner', `<div style="display:flex;flex-direction:column;gap:8px">${k.banner('info', 'They don’t need the app', 'Your contact gets an SMS with your location.')}${k.banner('warning', `Last seen ${m('42 min')} ago`, 'Sami’s location may be out of date.')}${k.banner('emergency', 'Emergency · Georges Haddad', 'Possible fall — no one has responded yet')}${k.banner('ack', 'Maya is responding', `Last update ${m('14:03')}`)}</div>`, 'info, warning, emergency, acknowledged')}`;

      const col2 = `${S('Button', `<div style="display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:8px">${k.btn('Primary', 'primary')}${k.btn('Secondary', 'secondary')}${k.btn('Destructive', 'destructive')}${k.btn('Disabled', 'disabled')}${k.btn('Call', 'primary', { icon: 'phone' })}${k.btn('Directions', 'secondary', { icon: 'nav' })}</div>`, '52 tall, radius 8')}
${S('Input', `<div style="display:flex;flex-direction:column;gap:12px">${k.field('First name', k.input('Karim'))}${k.field('Focused', k.input('Haddad', { focus: true }))}${k.field('Mobile number', k.phone('70 123 456'), { hint: 'Hint text sits under the field.' })}${k.field('Relationship', k.select(['Sister', 'Brother']))}<div role="group" aria-label="Verification code" dir="ltr" style="display:flex;gap:8px">${code}</div><div style="display:flex;align-items:center;gap:12px">${k.toggle(true, 'On')}${k.toggle(false, 'Off')}<span style="${t(13, 400, c.ink3)}">Toggle, on and off</span></div></div>`, 'labels above, never as placeholder')}
${S('Status line', `<div style="display:flex;flex-direction:column;gap:10px">${statusRow('OK', 'ok', `At Home · updated ${m('2 min')} ago`)}${statusRow('Stale', 'stale', `Last seen ${m('42 min')} ago`)}${statusRow('Location off', 'off', 'Location sharing is off')}${statusRow('Countdown', 'countdown', `Possible fall — waiting for Georges · ${m('0:24')}`)}${statusRow('Emergency', 'emergency', 'SOS — no one has responded yet')}${statusRow('Acknowledged', 'ack', 'Maya is responding')}${statusRow('Resolved', 'resolved', 'Resolved · Safe')}</div>`, 'always in words')}
${S('Map marker and safe zone', `<div style="position:relative;height:168px;overflow:hidden;border-radius:12px;border:1px solid ${c.line}">${k.map(400, 168, { vb: '20 180 400 168' })}${k.zone(110, 92, 46, 'Home')}${k.marker(110, 92, 'G', 'ok')}${k.marker(212, 60, 'S', 'stale')}${k.marker(300, 84, 'L', 'emergency')}${k.meDot(356, 44)}</div>`, 'emergency marker pulses')}`;

      const col3 = `${S('Avatar with status ring', `<div style="display:flex;justify-content:space-between">${av('ok', 'OK')}${av('stale', 'Stale')}${av('off', 'Off')}${av('countdown', 'Count')}${av('emergency', 'SOS')}${av('ack', 'Ack')}${av('resolved', 'Done')}</div>`, '3 px ring')}
${S('Member row', `<div style="border-bottom:1px solid ${c.line};margin:0 -20px">${k.memberRow(fam[0])}${k.memberRow(fam[3])}</div>`, '56 tall')}
${S('Bottom sheet', `<div style="position:relative;height:168px;overflow:hidden;border-radius:12px;border:1px solid ${c.line};background:${c.land}"><div style="position:absolute;left:0;right:0;bottom:0;height:128px;display:flex;flex-direction:column;background:${c.surf};border-radius:20px 20px 0 0;box-shadow:${c.sheet}">${k.grabber()}<div style="padding:4px 20px 12px;${t(20, 600, c.ink)}">Family</div>${k.memberRow(fam[1])}</div></div>`, 'radius 20, the only shadowed surface')}
${S('Tab bar', `<div style="width:390px;overflow:hidden;border-radius:12px;border:1px solid ${c.line}">${k.tabbar('family')}</div>`, 'active tab uses the fill icon')}
${S('Countdown', `<div style="display:flex;align-items:center;height:132px;padding:0 24px;border-radius:12px;background:${c.signal}">${m('0:30', 'font-size:96px;line-height:96px;font-weight:500;letter-spacing:-0.02em;color:#FFFFFF')}</div>`, 'IBM Plex Mono, 96 to 120')}
${S('SOS button', `<div style="display:flex;justify-content:space-between;padding:0 8px">${mini(0, 'Idle')}${mini(0.6, 'Filling')}${mini(1, 'Triggered')}</div>`, 'press and hold 2 s')}`;

      const html = `<div style="width:1440px;height:1720px;padding:64px;display:flex;flex-direction:column;gap:40px;background:${c.paper};color:${c.ink};font-family:${FONT};font-size:15px;line-height:20px;-webkit-font-smoothing:antialiased">
<header style="display:flex;align-items:flex-end;justify-content:space-between;gap:24px;height:64px;flex:none">
<div><div style="display:flex">${k.wordmark(32)}</div><h1 style="margin-top:4px;${t(15, 400, c.ink2)}">Component sheet · calm under pressure</h1></div>
<div style="${t(13, 400, c.ink3)}">${m('4')} px grid · radius ${m('8 / 12 / 20')} · hairlines ${m('1')} px · shadows only on floating layers</div>
</header>
<div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:56px;align-items:start">
<div style="display:flex;flex-direction:column;gap:40px">${col1}</div>
<div style="display:flex;flex-direction:column;gap:40px">${col2}</div>
<div style="display:flex;flex-direction:column;gap:40px">${col3}</div>
</div>
</div>`;
      return { html };
    },
  },
};
