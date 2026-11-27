// 6 · Drive mode, 7 · SOS, 8 · Countdown, 9 and 10 · Active emergency.

const RING = 791.7; // circumference of the r=126 progress ring

function sosScreen(k, mode) {
  const { c, L, t, m, ic } = k;
  const live = mode === 'live';
  const left = live ? (k.web ? '<span class="mono"><span data-left>2.0</span> s</span>' : '<span class="mono">{{left}}</span>') : m('0.8 s');
  const leftAr = live && k.web ? '<span class="mono" data-left>2.0</span> ث' : `${m('0.8')} ث`;
  const T = {
    idle: {
      h: L('Hold for 2 seconds to send an SOS', 'اضغط مطولاً لثانيتين لإرسال نداء SOS'),
      p: L('Your emergency contacts get your location. Release early to cancel.', 'يصل موقعك إلى جهات اتصال الطوارئ. ارفع إصبعك قبل انتهاء المدة للإلغاء.'),
      cap: L(`Hold for ${m('2.0 s')}`, `اضغط مطولاً ${m('2.0')} ث`),
    },
    filling: { h: L('Keep holding', 'واصل الضغط'), p: L('Release now to cancel. Nothing has been sent yet.', 'ارفع إصبعك الآن للإلغاء. لم يُرسل أي شيء بعد.'), cap: L(`${left} left · release to cancel`, `${leftAr} متبقية · ارفع إصبعك للإلغاء`) },
    sent: { h: L('SOS sent', 'تم إرسال نداء SOS'), p: L('Your emergency contacts are being alerted with your location now.', 'يجري الآن تنبيه جهات اتصال الطوارئ وإرسال موقعك.'), cap: L(`Sent at ${m('14:02:41')}`, `أُرسل الساعة ${m('14:02:41')}`) },
  };
  const wrap = (flag, init, html) => (live ? k.cond(flag, init, html) : html);
  const states = live ? [['idle', 'idle', true], ['filling', 'holding', false], ['sent', 'fired', false]] : [[mode, '', true]];
  const head = states.map(([s, flag, init]) => wrap(flag, init, `<div><h1 style="${t(24, 600, c.ink)}">${T[s].h}</h1><p style="margin-top:8px;${t(15, 400, c.ink2)}">${T[s].p}</p></div>`)).join('\n');
  const cap = states.map(([s, flag, init]) => wrap(flag, init, `<div style="${t(17, 500, s === 'sent' ? c.signalInk : c.ink2)}">${T[s].cap}</div>`)).join('\n');
  const off = live ? (k.web ? `${RING}px` : '{{ringOff}}') : mode === 'filling' ? `${(RING * 0.4).toFixed(1)}px` : mode === 'sent' ? '0px' : `${RING}px`;
  const hold = live ? (k.web ? ' data-act="sos-hold"' : ' onPointerDown="{{down}}" onPointerUp="{{up}}" onPointerLeave="{{up}}" onPointerCancel="{{up}}"') : '';
  const before = `<div style="display:flex;align-items:flex-start;gap:10px;padding-bottom:12px">${ic('users', c.ink2, 20)}<span style="flex:1;${t(13, 400, c.ink2)}">${L(`Alerts your ${m('3')} emergency contacts in order, and your family at once if you added one.`, `تُنبَّه جهات اتصال الطوارئ الـ${m('3')} بالترتيب، وعائلتك فوراً إن أضفتها.`)}</span></div>${k.btn(L(`Call ${m('140')} instead`, `الاتصال بالرقم ${m('140')} بدلاً من ذلك`), 'secondary', { icon: 'phone' })}`;
  const after = `<div style="display:flex;flex-direction:column;gap:8px">${k.btn(L('See who was alerted', 'عرض من تم تنبيههم'), 'primary', { to: k.to('soloSos') })}${k.btn(L('I’m safe, cancel the SOS', 'أنا بخير، ألغِ النداء'), 'secondary', live ? { attrs: k.web ? 'data-act="sos-reset"' : 'onClick="{{reset}}"' } : {})}</div>`;
  const bottom = live ? `${wrap('notFired', true, `<div>${before}</div>`)}${wrap('fired', false, after)}` : mode === 'sent' ? after : before;
  const html = k.screen(`${k.safe()}${k.nav('', { back: k.to('safety'), close: true })}
<div style="flex:none;padding:8px 20px 0">${head}</div>
<div style="flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">
<div style="position:relative;width:264px;height:264px;flex:none">
<svg width="264" height="264" viewBox="0 0 264 264" aria-hidden="true" style="position:absolute;left:0;top:0;transform:rotate(-90deg)"><circle cx="132" cy="132" r="126" fill="none" stroke="${c.signalWash}" stroke-width="10"/><circle cx="132" cy="132" r="126" fill="none" stroke="${c.signal}" stroke-width="10" stroke-dasharray="${RING}"${live && k.web ? ' data-ring' : ''} style="stroke-dashoffset:${off}"/></svg>
<button type="button" aria-label="${L('SOS. Press and hold for 2 seconds', 'SOS. اضغط مطولاً لثانيتين')}"${hold} style="position:absolute;left:24px;top:24px;width:216px;height:216px;padding:0;border:0;border-radius:50%;background:${c.signal};touch-action:none;user-select:none;-webkit-user-select:none"><span style="font-size:44px;line-height:48px;font-weight:600;letter-spacing:0.06em;color:#FFFFFF">SOS</span></button>
</div>
${cap}
</div>
<div style="flex:none;padding:0 20px 24px">${bottom}</div>`);
  if (!live) return html;
  return {
    html, interactive: true,
    logic: `class Component extends DCLogic {
renderVals() {
const s = this.state || {};
const p = s.p || 0;
const fired = !!s.fired;
return {
ringOff: (${RING} * (1 - (fired ? 1 : p))).toFixed(1) + 'px',
left: (2 * (1 - p)).toFixed(1) + ' s',
idle: !fired && p === 0, holding: !fired && p > 0, fired, notFired: !fired,
down: () => this.begin(), up: () => this.release(),
reset: () => this.setState({ p: 0, fired: false }),
};
}
begin() {
if ((this.state || {}).fired) return;
const t0 = performance.now();
cancelAnimationFrame(this.raf);
const tick = () => {
const p = Math.min(1, (performance.now() - t0) / 2000);
if (p >= 1) { this.raf = 0; this.setState({ p: 1, fired: true }); return; }
this.setState({ p });
this.raf = requestAnimationFrame(tick);
};
this.raf = requestAnimationFrame(tick);
}
release() {
if ((this.state || {}).fired) return;
cancelAnimationFrame(this.raf);
this.raf = 0;
this.setState({ p: 0 });
}
componentWillUnmount() { cancelAnimationFrame(this.raf); }
}`,
  };
}

// Full-bleed red countdown: nothing on screen but the reason, the time and the two answers.
function countdown(k, o) {
  const { c, L, rtl } = k;
  return k.screen(`${k.safe()}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:28px 20px 24px">
<h1 style="font-size:24px;line-height:30px;font-weight:600;color:#FFFFFF">${o.h}</h1>
<p style="margin-top:2px;font-size:24px;line-height:30px;font-weight:400;color:#FFFFFF">${o.p}</p>
<div class="mono" role="timer" aria-label="${o.aria}" style="margin-top:8px;font-size:120px;line-height:120px;font-weight:500;letter-spacing:-0.02em;color:#FFFFFF;text-align:${rtl ? 'right' : 'left'}">${o.time}</div>
<div style="flex:1;min-height:16px"></div>
<a href="${k.to(o.ok)}" style="height:300px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#FFFFFF;color:${c.navy};font-size:44px;line-height:48px;font-weight:600">${L('I’m OK', 'أنا بخير')}</a>
<a href="${k.to(o.help)}" style="height:64px;flex:none;margin-top:12px;display:flex;align-items:center;justify-content:center;border:2px solid #FFFFFF;border-radius:8px;background:transparent;color:#FFFFFF;font-size:24px;line-height:30px;font-weight:500">${L('Get help now', 'أحتاج مساعدة الآن')}</a>
</div>`, { bg: c.signal });
}

export default {
  drive: {
    title: 'Drive mode',
    render(k) {
      const { c, t, m, ic } = k;
      const step = (n, html) => `<div style="display:flex;align-items:flex-start;gap:12px;padding:10px 0;border-top:1px solid ${c.line}">${m(n, `width:16px;flex:none;${t(15, 500, c.ink3)}`)}<span style="flex:1;${t(15, 400, c.ink)}">${html}</span></div>`;
      const card = (on) => `<div style="margin-top:16px;padding:16px;border-radius:12px;background:${on ? c.safeWash : c.card};border:1px solid ${on ? c.safeLine : c.line}">
<div style="display:flex;align-items:flex-start;gap:12px">${ic('shield', on ? c.safeInk : c.ink3, 28)}<div style="flex:1;min-width:0"><div style="${t(20, 600, c.ink)}">${on ? 'Crash detection is on' : 'Crash detection is off'}</div><div style="margin-top:2px;${t(13, 400, c.ink2)}">${on ? `Protecting this drive since ${m('08:12')} · <a href="${k.to('driveActive')}" style="color:${c.brandInk};font-weight:500">Open drive view</a>` : `Start it before you drive, or let it start by itself when you connect to your car or drive faster than ${m('25 km/h')}.`}</div></div></div>
${k.btn(on ? 'Stop driving protection' : 'Start driving protection', on ? 'secondary' : 'primary', { attrs: k.web ? 'data-act="drive-toggle"' : 'onClick="{{toggle}}"', style: 'margin-top:16px;width:100%;' })}
</div>`;
      const html = k.screen(`${k.safe()}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:12px 20px 0">
<h1 style="${t(24, 600, c.ink)}">Drive</h1>
${k.cond('on', true, card(true))}
${k.cond('off', false, card(false))}
<div style="margin-top:16px">
${k.row(`${ic('car', c.ink2)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">Vehicle device</div>${k.status('ok', `Connected · ${m('76%')} · last signal ${m('12 s')} ago`)}</div>${ic('caretR', c.ink3, 16, { flip: true })}`, { h: 64, pad: '0', to: k.to('devices') })}
${k.row(`<span style="flex:1;${t(15, 400, c.ink)}">Start automatically when I drive</span>${k.toggle(true, 'Start automatically when I drive')}`, { h: 56, pad: '0' })}
${k.row(`${ic('shield', c.ink2)}<span style="flex:1;${t(15, 500, c.ink)}">Crash detection settings</span>${ic('caretR', c.ink3, 16, { flip: true })}`, { h: 52, pad: '0', to: k.to('driveSettings') })}
</div>
<h2 style="margin-top:16px;padding-bottom:8px;border-top:1px solid ${c.line};padding-top:16px;${t(13, 600, c.ink2)}">If a crash is detected</h2>
${step('1', `An alarm sounds and a ${m('30 s')} countdown starts.`)}
${step('2', 'Tap “I’m OK” and nothing is sent.')}
${step('3', `No answer: your emergency contacts get your location, and you can call the Red Cross on ${m('140')}.`)}
</div>
${k.tabbar('drive')}`);
      return {
        html, interactive: true,
        logic: `class Component extends DCLogic {
renderVals() {
const on = (this.state || {}).on !== false;
return { on, off: !on, toggle: () => this.setState({ on: !on }) };
}
}`,
      };
    },
  },

  sos: { title: 'SOS, press and hold', render: (k) => sosScreen(k, 'live') },
  sosIdle: { title: 'SOS, idle', render: (k) => sosScreen(k, 'idle') },
  sosFilling: { title: 'SOS, filling', render: (k) => sosScreen(k, 'filling') },
  sosSent: { title: 'SOS, triggered', render: (k) => sosScreen(k, 'sent') },

  countdown: {
    title: 'Countdown after a crash',
    render: (k) => countdown(k, {
      h: k.L('Crash detected', 'تم رصد حادث'), p: k.L('Alerting your emergency contacts in', 'سيتم تنبيه جهات اتصال الطوارئ خلال'),
      time: '0:30', aria: k.L('30 seconds left', 'تبقّى 30 ثانية'), ok: 'driveActive', help: 'crashSent',
    }),
  },

  checkinDue: {
    title: 'Countdown after a missed check-in',
    render: (k) => countdown(k, {
      h: k.L('Check-in time is up', 'انتهى وقت تسجيل الوصول'), p: k.L('Alerting Rania Khoury in', 'سيتم تنبيه رانيا خوري خلال'),
      time: '1:00', aria: k.L('60 seconds left', 'تبقّت 60 ثانية'), ok: 'safety', help: 'soloSos',
    }),
  },

  emSelf: {
    title: 'Active emergency, your own',
    render(k) {
      const { c, t, m, ic } = k;
      const who = (ch, kind, name, via, word, col, weight, time) => `<div style="display:flex;align-items:center;gap:10px;height:44px;border-top:1px solid ${c.line}">${k.avatar(ch, kind, 28)}<div style="flex:1;min-width:0;${t(15, 500, c.ink)}">${name}<span style="${t(13, 400, c.ink3)}"> · ${via}</span></div><span style="${t(13, weight, col)}">${word}</span>${m(time, t(12, 400, c.ink3))}</div>`;
      return k.screen(`${k.safe()}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:16px 20px 0">
${k.status('emergency', `SOS active · ${m('02:14')}`)}
<h1 style="margin-top:8px;${t(24, 600, c.ink)}">Your family has been alerted</h1>
<p style="margin-top:6px;${t(15, 400, c.ink2)}">They can see where you are.</p>
${k.banner('ack', 'Maya is responding', `On her way · last update ${m('14:03')}`, { style: 'margin-top:16px;' })}
<div style="display:flex;align-items:flex-start;gap:10px;margin-top:12px;padding:10px 0;border-top:1px solid ${c.line}">${ic('pin', c.ink2, 20)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">Avenue Charles Malek, Achrafieh</div><div style="${t(13, 400, c.ink2)}">${m('33.8899, 35.5196')} · sharing live</div></div></div>
<h2 style="padding:12px 0 8px;border-top:1px solid ${c.line};${t(13, 600, c.ink2)}">Who was notified</h2>
${who('M', 'ack', 'Maya Haddad', 'app', 'Responding', c.skyInk, 600, '14:03')}
${who('G', 'ok', 'Georges Haddad', 'app', 'Delivered', c.ink2, 400, '14:02')}
${who('L', 'ok', 'Lea Haddad', 'app', 'Delivered', c.ink2, 400, '14:02')}
${who('N', 'off', 'Nadia Haddad', 'app', 'Delivered', c.ink2, 400, '14:02')}
${who('S', 'stale', 'Sami Haddad', 'app', 'Sent', c.ink3, 400, '14:02')}
${who('R', 'resolved', 'Rania Khoury', 'SMS', 'Delivered', c.ink2, 400, '14:02')}
</div>
<div style="flex:none;display:flex;flex-direction:column;gap:8px;padding:12px 20px 24px;border-top:1px solid ${c.line}">
<button type="button" style="height:64px;display:flex;align-items:center;justify-content:center;gap:12px;border-radius:8px;border:1px solid ${c.brand};background:${c.brand};color:#FFFFFF">${ic('phone', '#FFFFFF', 28)}<span style="display:flex;flex-direction:column;align-items:flex-start"><span style="font-size:20px;line-height:26px;font-weight:600">Call ${m('140')}</span><span style="font-size:13px;line-height:18px;font-weight:400">Lebanese Red Cross</span></span></button>
${k.btn('I’m safe now', 'secondary')}
</div>`);
    },
  },

  emFamily: {
    title: 'Active emergency, received by family',
    render(k) {
      const { c, L, t, m, ic } = k;
      const cell = (label, value) => `<div><div style="${t(13, 400, c.ink2)}">${label}</div>${m(value, t(20, 600, c.ink))}</div>`;
      const kv = (label, value) => `<div style="display:flex;gap:8px;${t(15, 400, c.ink)}"><span style="width:96px;flex:none;${t(13, 400, c.ink2)}line-height:20px;">${label}</span><span style="flex:1;min-width:0">${value}</span></div>`;
      const tl = (time, text) => `<div style="display:flex;align-items:baseline;gap:12px;min-height:26px">${m(time, `flex:none;${t(13, 400, c.ink3)}`)}<span style="flex:1;${t(15, 400, c.ink)}">${text}</span></div>`;
      return k.screen(`
<div role="alert" style="flex:none;display:flex;align-items:flex-start;gap:12px;padding:56px 20px 14px;background:${c.signalDeep};color:#FFFFFF">
${ic('warn', '#FFFFFF', 24)}
<div style="flex:1;min-width:0"><div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;font-size:17px;line-height:24px;font-weight:600"><span>${L('Emergency · Georges Haddad', 'طوارئ · جورج حداد')}</span>${m('01:12', 'font-weight:500')}</div><div style="font-size:15px;line-height:20px;font-weight:400">${L('Possible fall — no one has responded yet', 'سقوط محتمل — لم يستجب أحد بعد')}</div></div>
</div>
<div style="position:relative;height:164px;flex:none;overflow:hidden;border-bottom:1px solid ${c.line}">
${k.map(390, 164, { vb: '95 168 390 164' })}
${k.zone(195, 82, 44)}
${k.meDot(141, 28)}
${k.marker(195, 82, L('G', 'ج'), 'emergency', { label: L('Georges Haddad, emergency', 'جورج حداد، حالة طوارئ') })}
<span style="position:absolute;inset-inline-start:12px;bottom:12px;padding:4px 8px;border-radius:4px;background:${c.surf};border:1px solid ${c.line};box-shadow:${c.float};${t(13, 500, c.ink)}">${L(`${m('1.2 km')} from you`, `على بُعد ${m('1.2')} كم منك`)}</span>
</div>
<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding:12px 20px 0">
<div style="display:flex;align-items:flex-start;gap:10px">${ic('pin', c.ink2, 20)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${L('Rue Sursock, Achrafieh', 'شارع سرسق، الأشرفية')}</div><div style="${t(13, 400, c.ink2)}">${L(`Updated ${m('10 s')} ago · inside Home`, `آخر تحديث منذ ${m('10')} ث · داخل المنزل`)}</div></div></div>
<div style="display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:12px;background:${c.card};border:1px solid ${c.line}">
<h2 style="${t(13, 600, c.ink2)}">${L('Medical information', 'المعلومات الطبية')}</h2>
<div style="display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:8px">${cell(L('Blood type', 'فصيلة الدم'), 'A+')}${cell(L('Age', 'العمر'), '78')}</div>
${kv(L('Conditions', 'الحالات المرضية'), L('Hypertension, type 2 diabetes', 'ارتفاع ضغط الدم، سكري من النوع الثاني'))}
${kv(L('Allergies', 'الحساسية'), L('Penicillin', 'البنسلين'))}
${kv(L('Medications', 'الأدوية'), L('Amlodipine, metformin', 'أملوديبين، ميتفورمين'))}
</div>
<div><h2 style="padding-bottom:4px;${t(13, 600, c.ink2)}">${L('Timeline', 'تسلسل الأحداث')}</h2>
${tl('14:02:10', L('Fall detected by Georges’s watch', 'رصدت ساعة جورج سقوطاً'))}
${tl('14:02:40', L(`No answer to the ${m('30 s')} countdown`, `لا استجابة للعدّ التنازلي (${m('30')} ث)`))}
${tl('14:02:41', L('Family and Rania Khoury alerted', 'تم تنبيه العائلة ورانيا خوري'))}
${tl('14:02:52', L(`Alert delivered to ${m('5')} people`, `وصل التنبيه إلى ${m('5')} أشخاص`))}
</div>
</div>
<div style="flex:none;display:flex;flex-direction:column;gap:8px;padding:12px 20px 24px;border-top:1px solid ${c.line};background:${c.surf}">
${k.btn(L('I’m responding', 'أنا أستجيب الآن'), 'primary')}
<div style="display:flex;gap:8px">${k.btn(L('Call Georges', 'اتصل بجورج'), 'secondary', { icon: 'phone', flex: '1', style: 'padding:0 8px;' })}${k.btn(L(`Call ${m('140')}`, `اتصل بالرقم ${m('140')}`), 'secondary', { icon: 'phone', flex: '1', style: 'padding:0 8px;' })}</div>
</div>`);
    },
  },
};
