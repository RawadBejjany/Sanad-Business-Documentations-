// 11 · Alerts history, 12 · Emergency contacts, 13 · Devices, 14 · Me.
export default {
  alerts: {
    title: 'Alerts and incident history',
    render(k) {
      const { c, t, m, ic } = k;
      const filt = (label, on) => `<button type="button" aria-pressed="${on}" style="height:44px;flex:none;padding:0 12px;border-radius:8px;border:1px solid ${on ? c.ink : c.line2};background:${on ? c.ink : c.surf};${t(13, 500, on ? c.paper : c.ink)}">${label}</button>`;
      const zoneNote = `<div style="${t(13, 400, c.ink3)}">Zone alert</div>`;
      const ev = (icon, title, outcome, time) => k.row(`${ic(icon, c.ink2)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${title}</div>${outcome}</div>${m(time, t(13, 400, c.ink3))}`, { h: 56, to: '#' });
      const day = (label) => k.sec(label, { pad: '12px 20px 6px' });
      return k.screen(`${k.safe()}
${k.nav('Alerts', { back: k.to('safety') })}<div style="flex:none;padding:0 20px">
<div role="group" aria-label="Filter alerts" style="display:flex;gap:6px">${filt('All', true)}${filt('SOS', false)}${filt('Falls', false)}${filt('Crashes', false)}${filt('Zones', false)}</div></div>
<div style="flex:1;min-height:0;display:flex;flex-direction:column;margin-top:4px">
${day('Today')}
${ev('clock', 'Check-in · you arrived home', k.status('resolved', 'Resolved · Safe'), '22:41')}
${ev('pin', 'Lea arrived at School', zoneNote, '08:14')}
${day('Yesterday')}
${ev('pulse', 'Possible fall · Georges', k.status('resolved', 'Resolved · Safe'), '19:42')}
${ev('pin', 'Maya left Work', zoneNote, '17:05')}
${day(`Mon ${m('23')} Nov`)}
${ev('car', 'Crash detected · Sami', k.status('resolved', 'Resolved · Safe'), '22:31')}
${ev('siren', 'SOS · Maya', k.status('resolved', 'Resolved · False alarm'), '16:20')}
${day(`Sat ${m('21')} Nov`)}
${ev('pin', 'Georges left Home', zoneNote, '09:02')}
</div>
${k.tabbar('safety')}`);
    },
  },

  contacts: {
    title: 'Emergency contacts',
    render(k) {
      const { c, t, m, ic } = k;
      const row = (n, name, rel, phone, when) => `<div style="display:flex;align-items:center;gap:12px;height:76px;flex:none;padding-inline:20px 8px;border-top:1px solid ${c.line}">${m(n, `width:20px;flex:none;${t(20, 500, c.ink3)}`)}<a href="${k.to('contactEdit')}" style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${name}<span style="${t(13, 400, c.ink3)}"> · ${rel}</span></div>${m(phone, `display:block;${t(13, 400, c.ink2)}`)}<div style="${t(13, 400, c.ink3)}">${when}</div></a><button type="button" aria-label="Drag to reorder ${name}" style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;padding:0;border:0;background:transparent;cursor:grab">${ic('drag', c.ink3)}</button></div>`;
      return k.screen(`${k.safe()}${k.nav('Emergency contacts', { back: k.to('me') })}
<p style="flex:none;padding:4px 20px 16px;${t(15, 400, c.ink2)}">Alerted one after another, in this order, until someone responds. Family in the app is always alerted at the same time.</p>
${row('1', 'Rania Khoury', 'Sister', '+961 3 555 012', 'Alerted first, straight away')}
${row('2', 'Dr Fadi Nassar', 'Family doctor', '+961 1 555 019', `After ${m('60 s')} with no response`)}
${row('3', 'Joseph Abi Nader', 'Neighbour', '+961 71 555 027', `After ${m('2 min')} with no response`)}
<p style="flex:none;padding:10px 20px;border-top:1px solid ${c.line};${t(13, 400, c.ink3)}">Drag a handle to change who is alerted first.</p>
<div style="flex:1"></div>
<div style="flex:none;display:flex;flex-direction:column;gap:12px;padding:0 20px 24px">
${k.banner('info', 'Contacts don’t need the app', 'They get an SMS with your location and a link to follow the incident.')}
${k.btn('Add a contact', 'secondary', { icon: 'plus', to: k.to('contactEdit') })}
</div>`);
    },
  },

  contactEdit: {
    title: 'Edit emergency contact',
    render(k) {
      const { c, t } = k;
      return k.screen(`${k.safe()}${k.nav('Edit contact', { back: k.to('contacts'), action: `<a href="${k.to('contacts')}" style="height:44px;display:flex;align-items:center;${t(15, 600, c.brandInk)}">Save</a>` })}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:16px;padding:12px 20px 24px">
${k.field('Full name', k.input('Rania Khoury'))}
${k.field('Mobile number', k.phone('3 555 012'))}
${k.field('Relationship', k.select(['Sister', 'Brother', 'Parent', 'Partner', 'Friend', 'Neighbour', 'Doctor']))}
${k.field('Alert order', k.select(['1st · alerted straight away', '2nd · after 60 s with no response', '3rd · after 2 min with no response']), { hint: 'Family in the app is alerted before any contact.' })}
<div style="flex:1"></div>
${k.btn('Remove contact', 'destructive', { icon: 'trash' })}
</div>`);
    },
  },

  devices: {
    title: 'Devices',
    render(k) {
      const { c, t, m, ic } = k;
      const spec = (label, value) => `<div><div style="${t(12, 400, c.ink3)}">${label}</div><div style="${t(15, 500, c.ink)}">${value}</div></div>`;
      const dev = (icon, name, role, kind, conn, bat, last) => `<div style="flex:none;display:flex;flex-direction:column;gap:10px;padding:14px 20px;border-top:1px solid ${c.line}">
<div style="display:flex;align-items:center;gap:12px"><div aria-hidden="true" style="width:40px;height:40px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:8px;background:${c.surf2};border:1px solid ${c.line}">${ic(icon, c.ink)}</div><div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${name}</div><div style="${t(13, 400, c.ink3)}">${role}</div></div>${ic('caretR', c.ink3, 16, { flip: true })}</div>
<div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px"><div><div style="${t(12, 400, c.ink3)}">Connection</div>${k.status(kind, conn, 'line-height:20px;')}</div>${spec('Battery', m(bat))}${spec('Last signal', last)}</div>
</div>`;
      return k.screen(`${k.safe()}${k.nav('Devices', { back: k.to('me') })}
${dev('mobile', 'This phone', 'Crash detection and SOS', 'ok', 'Connected', '82%', 'Now')}
${dev('watch', 'Smartwatch', 'Fall detection', 'ok', 'Connected', '64%', `${m('1 min')} ago`)}
${dev('car', 'Vehicle device', 'Crash detection in the car', 'stale', 'Not connected', '76%', `${m('3 h')} ago`)}
<div style="flex:1;border-top:1px solid ${c.line}"></div>
<div style="flex:none;padding:0 20px 24px">${k.btn('Pair a device', 'primary', { icon: 'plus', to: k.to('pair') })}</div>`);
    },
  },

  pair: {
    title: 'Pair a device',
    render(k) {
      const { c, t, m, ic } = k;
      const badge = (state, n) => `<div aria-hidden="true" style="width:28px;height:28px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:50%;${state === 'done' ? `background:${c.brand};border:2px solid ${c.brand}` : state === 'now' ? `border:2px solid ${c.brand}` : `border:1px solid ${c.line2}`}">${state === 'done' ? ic('check', '#FFFFFF', 16) : m(n, t(13, 600, state === 'now' ? c.brandInk : c.ink3))}</div>`;
      const step = (state, n, title, body, last) => `<div style="display:flex;gap:12px"><div style="display:flex;flex-direction:column;align-items:center;gap:4px">${badge(state, n)}${last ? '' : `<span aria-hidden="true" style="flex:1;width:1px;background:${c.line2}"></span>`}</div><div style="flex:1;min-width:0;padding-bottom:20px"><h2 style="${t(17, 600, state === 'next' ? c.ink3 : c.ink)}line-height:28px;">${title}</h2>${body}</div></div>`;
      return k.screen(`${k.safe()}${k.nav('Pair a device', { back: k.to('devices') })}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:16px 20px 0">
${step('done', '1', 'Choose the device', `<div style="display:flex;align-items:center;gap:8px;margin-top:4px">${ic('car', c.ink2, 20)}<span style="flex:1;${t(15, 400, c.ink)}">Vehicle device</span>${k.link('Change')}</div>`)}
${step('now', '2', 'Wake it up', `<p style="margin-top:4px;${t(15, 400, c.ink2)}">Hold the button on the device for ${m('3 s')}, until its light blinks blue.</p>
<div style="margin-top:12px;border-radius:12px;border:1px solid ${c.line};background:${c.card}">
<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;${t(13, 400, c.ink2)}">${ic('bluetooth', c.ink2, 16)}<span>Found nearby</span></div>
<div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-top:1px solid ${c.line}"><div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">Vehicle device</div><div style="${t(13, 400, c.ink3)}">ID ${m('4F2A-91C7')} · strong signal</div></div>${k.btn('Pair', 'primary', { h: 44, style: 'padding:0 20px;' })}</div>
</div>`)}
${step('next', '3', 'Confirm the code', `<p style="margin-top:4px;${t(15, 400, c.ink3)}">You’ll compare a 6-digit code on the device with the one shown here.</p>`, true)}
</div>
<div style="flex:none;display:flex;flex-direction:column;gap:12px;padding:0 20px 24px">
${k.banner('info', 'Keep the phone close', 'Stay next to the device until pairing has finished.')}
${k.btn('Cancel', 'secondary', { to: k.to('devices') })}
</div>`);
    },
  },

  me: {
    title: 'Me and settings',
    render(k) {
      const { c, t, m, ic } = k;
      const row = (icon, label, value, to) => k.row(`${ic(icon, c.ink2)}<span style="flex:1;${t(15, 500, c.ink)}">${label}</span><span style="${t(13, 400, c.ink2)}">${value}</span>${ic('caretR', c.ink3, 16, { flip: true })}`, { to: to || '#' });
      return k.screen(`${k.safe()}
<div style="flex:none;padding:12px 20px 16px"><h1 style="${t(24, 600, c.ink)}">Me</h1>
<div style="display:flex;align-items:center;gap:12px;margin-top:16px">${k.avatar('K', 'ok', 56)}<div style="flex:1;min-width:0"><div style="${t(20, 600, c.ink)}">Karim Haddad</div>${m('+961 70 123 456', `display:block;${t(13, 400, c.ink2)}`)}<div style="${t(13, 400, c.ink3)}">Parent · Haddad family</div></div>${k.link('Edit')}</div></div>
${row('user', 'Profile', 'Name, photo')}
${row('medical', 'Medical info', `${m('O+')} · ${m('1')} allergy`)}
${row('phone', 'Emergency contacts', m('3'), k.to('contacts'))}
${row('siren', 'Ways to raise an alert', 'Silent SOS on', k.to('sosSettings'))}
${row('bell', 'Alert history', '', k.to('alerts'))}
${row('mobile', 'Devices', `${m('2')} of ${m('3')} connected`, k.to('devices'))}
${row('globe', 'Language', 'English')}
${row('info', 'Notifications', 'On')}
${row('lock', 'Privacy', `Sharing with ${m('4')} of ${m('5')}`, k.to('sharing'))}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding:16px 20px 0;border-top:1px solid ${c.line}">
${k.btn('Sign out', 'secondary', { icon: 'exit', flip: true })}
<div style="display:flex;align-items:center;gap:8px">${k.wordmark(13, c.ink3)}<span style="${t(12, 400, c.ink3)}">Version ${m('1.0.0')}</span></div>
</div>
${k.tabbar('me')}`);
    },
  },
};
