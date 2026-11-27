// 3 · Member detail, 4 · Family management, 5 · Safe zones.

// A stand-in QR: three finder squares plus a fixed pseudo-random field. Always dark on white.
function qr(k, size) {
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const finder = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  const inFinder = (x, y) => { const fx = x > 13 ? x - 14 : x; const fy = y > 13 ? y - 14 : y; const ring = fx === 0 || fx === 6 || fy === 0 || fy === 6; const core = fx > 1 && fx < 5 && fy > 1 && fy < 5; return ring || core; };
  let d = '';
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const sep = (x === 7 && (y <= 7 || y >= 13)) || (y === 7 && (x <= 7 || x >= 13)) || (x === 13 && y <= 7) || (y === 13 && x <= 7);
    const on = finder(x, y) ? inFinder(x, y) : sep ? false : rnd() > 0.52;
    if (on) d += `M${x} ${y}h1v1h-1z`;
  }
  return `<svg width="${size}" height="${size}" viewBox="-1.5 -1.5 24 24" role="img" aria-label="${k.L('QR code to join the family (sample)', 'رمز QR للانضمام إلى العائلة')}" shape-rendering="crispEdges" style="flex:none;display:block;background:#FFFFFF;border-radius:8px;border:1px solid ${k.c.line}"><path d="${d}" fill="${k.c.navy}"/></svg>`;
}

export default {
  member: {
    title: 'Member detail',
    render(k) {
      const { c, L, t, m, ic } = k;
      const kv = (label, value) => `<div style="display:flex;align-items:baseline;gap:12px;padding:11px 0;border-top:1px solid ${c.line}"><span style="width:104px;flex:none;${t(13, 400, c.ink2)}">${label}</span><span style="flex:1;min-width:0;${t(15, 400, c.ink)}">${value}</span></div>`;
      const ev = (icon, text, when) => `<div style="display:flex;align-items:center;gap:10px;height:40px;border-top:1px solid ${c.line}">${ic(icon, c.ink2, 20, { flip: true })}<span style="flex:1;${t(15, 400, c.ink)}">${text}</span><span style="${t(13, 400, c.ink3)}">${when}</span></div>`;
      const today = L('Today', 'اليوم'); const wed = L('Wed', 'الأربعاء');
      return k.screen(`
<div style="position:relative;height:236px;flex:none;overflow:hidden;border-bottom:1px solid ${c.line}">
${k.map(390, 236, { vb: '95 132 390 236' })}
${k.zone(195, 118, 44, L('Home', 'المنزل'))}
${k.marker(195, 118, L('G', 'ج'), 'ok', { label: L('Georges Haddad', 'جورج حداد') })}
<a href="${k.to('home')}" aria-label="${L('Back', 'رجوع')}" style="position:absolute;top:52px;inset-inline-start:12px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:8px;background:${c.surf};border:1px solid ${c.line};box-shadow:${c.float}">${ic('arrowL', c.ink, 24, { flip: true })}</a>
</div>
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:16px 20px 0">
<h1 style="${t(24, 600, c.ink)}">${L('Georges Haddad', 'جورج حداد')}</h1>
${k.status('ok', L(`At Home · updated ${m('2 min')} ago`, `في المنزل · آخر تحديث منذ ${m('2')} د`), 'margin-top:4px;')}
<div style="display:flex;gap:8px;margin-top:16px">${k.btn(L('Call', 'اتصال'), 'primary', { icon: 'phone', flex: '1' })}${k.btn(L('Directions', 'الاتجاهات'), 'secondary', { icon: 'nav', flex: '1', flip: true })}</div>
<div style="margin-top:16px">
${kv(L('Location', 'الموقع'), `${L('Rue Sursock, Achrafieh', 'شارع سرسق، الأشرفية')}<span class="mono" style="display:block;${t(12, 400, c.ink3)}">33.8934, 35.5160</span>`)}
${kv(L('Last update', 'آخر تحديث'), `${m('14:02')} · ${L(`${m('2 min')} ago`, `منذ ${m('2')} د`)}`)}
${kv(L('Battery', 'البطارية'), `${m('64%')} · ${L('not charging', 'غير موصول بالشاحن')}`)}
${kv(L('Current zone', 'المنطقة الحالية'), `${L('Home', 'المنزل')} · ${L('since', 'منذ')} ${m('11:42')}`)}
</div>
<h2 style="margin-top:16px;padding-bottom:8px;${t(13, 600, c.ink2)}">${L('Recent zone activity', 'آخر تحركات المناطق')}</h2>
${ev('enter', L('Entered Home', 'دخل المنزل'), `${today} ${m('11:42')}`)}
${ev('exit', L('Left Home', 'غادر المنزل'), `${today} ${m('09:15')}`)}
${ev('enter', L('Entered Home', 'دخل المنزل'), `${wed} ${m('18:20')}`)}
${ev('exit', L('Left Home', 'غادر المنزل'), `${wed} ${m('16:05')}`)}
</div>`);
    },
  },

  family: {
    title: 'Family management',
    render(k) {
      const { c, t, m, ic } = k;
      const phones = { maya: '+961 3 555 011', georges: '+961 71 555 013', lea: '+961 76 555 014', sami: '+961 78 555 015', nadia: '+961 3 555 016' };
      const person = (ch, kind, name, phone, role, you, to) => k.row(`${k.avatar(ch, kind)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${name}${you ? `<span style="${t(13, 400, c.ink3)}"> · You</span>` : ''}</div>${m(phone, t(13, 400, c.ink3))}</div><span style="${t(13, 500, c.ink2)}">${role}</span>${ic('caretR', c.ink3, 16, { flip: true })}`, { h: 56, to: to || '#' });
      const pending = (icon, main, sub, action) => k.row(`${ic(icon, c.ink2)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${main}</div><div style="${t(13, 400, c.ink3)}">${sub}</div></div><button type="button" style="height:44px;padding:0 4px;border:0;background:transparent;${t(15, 500, c.brandInk)}">${action}</button>`, { h: 56 });
      return k.screen(`${k.safe()}${k.nav('Haddad family', { back: k.to('home') })}
${k.sec('Members', { pad: '12px 20px 8px', action: `<span style="${t(13, 400, c.ink3)}">Tap a person to change their role</span>` })}
${person('K', 'ok', 'Karim Haddad', '+961 70 123 456', 'Parent', true)}
${k.family().map((p) => person(p.ch, p.kind, p.name, phones[p.id], p.role === 'parent' ? 'Parent' : p.id === 'georges' ? 'Cared for' : 'Member', false, p.id === 'georges' ? k.to('elder') : '#')).join('\n')}
${k.sec('Pending invites')}
${pending('chat', m('+961 79 555 020'), `Invited by SMS ${m('2 days')} ago`, 'Resend')}
${pending('qr', `Code ${m('K7M-2QX')}`, `Not used yet · expires in ${m('6 days')}`, 'Copy')}
<div style="flex:none;display:flex;flex-direction:column;gap:12px;padding:16px 20px 24px;border-top:1px solid ${c.line}">
${k.btn('Invite someone', 'primary', { icon: 'plus', to: k.to('invite') })}
<a href="${k.to('sharing')}" style="display:flex;align-items:center;gap:12px;height:52px;padding:0 14px;border-radius:8px;border:1px solid ${c.line2}">${ic('eye', c.ink2)}<span style="flex:1;${t(15, 500, c.ink)}">Who can see my location</span><span style="${t(13, 400, c.ink2)}">${m('4')} of ${m('5')}</span>${ic('caretR', c.ink3, 16, { flip: true })}</a>
</div>`);
    },
  },

  invite: {
    title: 'Invite to the family',
    render(k) {
      const { c, t, m } = k;
      return k.screen(`${k.safe()}${k.nav('Invite to the family', { back: k.to('family') })}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:16px;padding:12px 20px 24px">
<div><h2 style="${t(17, 600, c.ink)}">By phone number</h2><p style="margin-top:2px;${t(13, 400, c.ink2)}">They get an SMS with a link to join the Haddad family.</p></div>
${k.field('Mobile number', k.phone('79 555 020'))}
${k.field('Role', k.select(['Member', 'Parent']), { hint: 'Parents can add zones, invite and remove people.' })}
${k.btn('Send invite', 'primary')}
<div aria-hidden="true" style="display:flex;align-items:center;gap:12px;${t(13, 400, c.ink3)}"><span style="flex:1;height:1px;background:${c.line}"></span><span>or</span><span style="flex:1;height:1px;background:${c.line}"></span></div>
<div><h2 style="${t(17, 600, c.ink)}">By code or QR</h2><p style="margin-top:2px;${t(13, 400, c.ink2)}">Show this in person, or send the code any way you like.</p></div>
<div style="display:flex;gap:16px;align-items:stretch">
${qr(k, 148)}
<div style="flex:1;min-width:0;display:flex;flex-direction:column">
<span style="${t(13, 500, c.ink2)}">Family code</span>
${m('K7M-2QX', `margin-top:2px;${t(24, 500, c.ink)}`)}
<span style="${t(13, 400, c.ink3)}">Valid for ${m('7 days')}</span>
<div style="flex:1"></div>
<div style="display:flex;gap:8px">${k.btn('Copy', 'secondary', { icon: 'copy', h: 44, flex: '1', style: 'padding:0 8px;font-size:15px;' })}${k.btn('Share', 'secondary', { icon: 'share', h: 44, flex: '1', style: 'padding:0 8px;font-size:15px;' })}</div>
</div>
</div>
</div>`);
    },
  },

  sharing: {
    title: 'Who can see my location',
    render(k) {
      const { c, t, ic } = k;
      const person = (p, on) => k.row(`${k.avatar(p.ch, p.kind)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${p.name}</div><div style="${t(13, 400, on ? c.ink2 : c.ink3)}">${on ? 'Sees your live location' : 'Sees nothing'}</div></div>${k.toggle(on, `Share my location with ${p.first}`)}`, { h: 56 });
      return k.screen(`${k.safe()}${k.nav('Who can see my location', { back: k.to('family') })}
<p style="flex:none;padding:8px 20px 16px;${t(15, 400, c.ink2)}">Choose person by person. This only changes everyday sharing.</p>
${k.row(`<div style="flex:1;min-width:0"><div style="${t(17, 500, c.ink)}">Share my location</div><div style="${t(13, 400, c.ink2)}">Live position, battery and current zone</div></div>${k.toggle(true, 'Share my location')}`, { h: 68 })}
${k.sec('Family members')}
${k.family().map((p) => person(p, p.id !== 'nadia')).join('\n')}
${k.row(`${ic('clock', c.ink2)}<span style="flex:1;${t(15, 500, c.ink)}">Pause sharing for a while</span>${ic('caretR', c.ink3, 16, { flip: true })}`, { to: '#' })}
<div style="flex:none;padding:16px 20px 24px;border-top:1px solid ${c.line}">${k.banner('info', 'Emergencies override these choices', 'During an SOS, a crash or a fall, your whole family and your emergency contacts get your location.')}</div>`);
    },
  },

  zones: {
    title: 'Safe zones',
    render(k) {
      const { c, t, m, ic } = k;
      const z = (icon, name, radius, place, rule) => k.row(`<div aria-hidden="true" style="width:40px;height:40px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:8px;background:${c.zoneWash};border:1px solid ${c.zoneLine}">${ic(icon, c.zoneInk)}</div><div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${name}</div><div style="${t(13, 400, c.ink2)}">${m(radius)} · ${place}</div><div style="${t(13, 400, c.ink3)}">${rule}</div></div>${ic('caretR', c.ink3, 16, { flip: true })}`, { h: 76, to: k.to('zoneEdit') });
      return k.screen(`${k.safe()}${k.nav('Safe zones', { back: k.to('home'), action: `<a href="${k.to('zoneEdit')}" style="height:44px;display:flex;align-items:center;gap:4px;${t(15, 500, c.brandInk)}">${ic('plus', c.brandInk, 20)}<span>Add</span></a>` })}
<div style="position:relative;height:210px;flex:none;overflow:hidden;border-top:1px solid ${c.line}">
${k.map(390, 210, { vb: '0 180 390 210' })}
${k.zone(290, 70, 36, 'Home')}${k.zone(104, 82, 30, 'Work')}${k.zone(170, 172, 32, 'School')}
</div>
${z('house', 'Home', '150 m', 'Rue Sursock, Achrafieh', 'Everyone · alerts on enter and exit')}
${z('school', 'School', '200 m', 'Verdun', 'Lea · alerts on enter and exit')}
${z('briefcase', 'Work', '150 m', 'Hamra', 'Maya, Karim · alerts off')}
${z('pin', 'Summer house', '300 m', 'Broummana', 'Everyone · alerts on enter')}
<div style="flex:none;padding:16px 20px 24px;border-top:1px solid ${c.line}">${k.btn('Add a safe zone', 'secondary', { icon: 'plus', to: k.to('zoneEdit') })}</div>`);
    },
  },

  zoneEdit: {
    title: 'Safe zone editor',
    render(k) {
      const { c, t, m, ic } = k;
      const chip = (name, on) => `<button type="button" role="checkbox" aria-checked="${on}" style="height:44px;flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:4px;padding:0 4px;border-radius:8px;border:${on ? `2px solid ${c.brand}` : `1px solid ${c.line2}`};background:${on ? c.brandWash : c.surf};${t(13, on ? 600 : 400, c.ink)}">${on ? ic('check', c.brandInk, 16) : ''}<span>${name}</span></button>`;
      const sw = (label, on) => `<div style="display:flex;align-items:center;gap:12px;height:48px;border-top:1px solid ${c.line}"><span style="flex:1;${t(15, 400, c.ink)}">${label}</span>${k.toggle(on, label)}</div>`;
      return k.screen(`${k.safe()}${k.nav('Edit zone', { back: k.to('zones'), action: `<a href="${k.to('zones')}" style="height:44px;display:flex;align-items:center;${t(15, 600, c.brandInk)}">Save</a>` })}
<div style="position:relative;height:240px;flex:none;overflow:hidden;border-top:1px solid ${c.line};border-bottom:1px solid ${c.line}">
${k.map(390, 240, { vb: '-25 232 390 240' })}
${k.zone(195, 120, 64)}
<span aria-hidden="true" style="position:absolute;left:187px;top:112px;width:16px;height:16px;border-radius:50%;background:${c.zoneEdge};border:3px solid #FFFFFF;box-shadow:${c.float}"></span>
<button type="button" aria-label="Drag to change the radius" style="position:absolute;left:247px;top:108px;width:24px;height:24px;padding:0;border-radius:50%;background:#FFFFFF;border:2px solid ${c.zoneEdge};box-shadow:${c.float};cursor:ew-resize"></button>
${m('200 m', `position:absolute;left:279px;top:109px;padding:2px 6px;border-radius:4px;background:${c.surf};border:1px solid ${c.line};box-shadow:${c.float};${t(13, 500, c.ink)}`)}
<span style="position:absolute;inset-inline-start:12px;bottom:12px;padding:4px 8px;border-radius:4px;background:${c.surf};border:1px solid ${c.line};box-shadow:${c.float};${t(12, 400, c.ink2)}">Drag the circle to move it, the handle to resize</span>
</div>
<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:14px;padding:16px 20px 24px">
${k.field('Name', k.input('School'))}
<div><div style="display:flex;justify-content:space-between;align-items:baseline"><span style="${t(13, 500, c.ink2)}">Radius</span>${m('200 m', t(15, 500, c.ink))}</div>
<input type="range" min="100" max="1000" step="50" value="200" aria-label="Radius in metres" style="display:block;width:100%;height:28px;margin:4px 0 0;accent-color:${c.brand}">
<div style="display:flex;justify-content:space-between">${m('100 m', t(12, 400, c.ink3))}${m('1 km', t(12, 400, c.ink3))}</div></div>
<div role="group" aria-label="Applies to"><span style="display:block;margin-bottom:6px;${t(13, 500, c.ink2)}">Applies to</span><div style="display:flex;gap:6px">${chip('Lea', true)}${chip('Sami', false)}${chip('Georges', false)}${chip('Maya', false)}${chip('Nadia', false)}</div></div>
<div>${sw('Alert me when someone enters', true)}${sw('Alert me when someone leaves', true)}</div>
${k.btn('Delete zone', 'destructive', { icon: 'trash', h: 44 })}
</div>`);
    },
  },
};
