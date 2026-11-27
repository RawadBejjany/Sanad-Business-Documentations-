// Personal safety (launch module): the Safety home, check-in timer, live location, ways to raise an alert,
// the "your contacts have been alerted" screens for an SOS and a crash, and what an emergency contact sees.

// The screen you are left on once an alert has gone out and you live alone in the app: contacts, not family.
function soloAlert(k, kind) {
  const { c, L, t, m, ic } = k;
  const crash = kind === 'crash';
  const who = (ch, st, name, via, word, col, weight, time) => `<div style="display:flex;align-items:center;gap:10px;height:44px;border-top:1px solid ${c.line}">${k.avatar(ch, st, 28)}<div style="flex:1;min-width:0;${t(15, 500, c.ink)}">${name}<span style="${t(13, 400, c.ink3)}"> · ${via}</span></div><span style="${t(13, weight, col)}">${word}</span>${m(time, t(12, 400, c.ink3))}</div>`;
  const kv = (icon, main, sub) => `<div style="display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-top:1px solid ${c.line}">${ic(icon, c.ink2, 20)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${main}</div><div style="${t(13, 400, c.ink2)}">${sub}</div></div></div>`;
  const place = crash
    ? kv('pin', L('Corniche al-Mazraa, Beirut', 'كورنيش المزرعة، بيروت'), L(`Eastbound · ${m('33.8800, 35.4990')} · sharing live`, `باتجاه الشرق · ${m('33.8800, 35.4990')} · مشاركة مباشرة`))
    : kv('pin', L('Avenue Charles Malek, Achrafieh', 'جادة شارل مالك، الأشرفية'), L(`${m('33.8899, 35.5196')} · sharing live`, `${m('33.8899, 35.5196')} · مشاركة مباشرة`));
  const impact = crash ? kv('car', L(`Hard impact at ${m('14:02:10')}`, `اصطدام قوي الساعة ${m('14:02:10')}`), L(`About ${m('64 km/h')} just before · no answer to the countdown`, `نحو ${m('64')} كم/س قبل الاصطدام · لا استجابة للعدّ التنازلي`)) : '';
  return k.screen(`${k.safe()}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:16px 20px 0">
${k.status('emergency', crash ? L(`Crash alert active · ${m('02:14')}`, `تنبيه حادث نشط · ${m('02:14')}`) : L(`SOS active · ${m('02:14')}`, `نداء SOS نشط · ${m('02:14')}`))}
<h1 style="margin-top:8px;${t(24, 600, c.ink)}">${L('Your emergency contacts have been alerted', 'تم تنبيه جهات اتصال الطوارئ')}</h1>
<p style="margin-top:6px;${t(15, 400, c.ink2)}">${L('They can see where you are and your medical information.', 'يمكنهم رؤية موقعك ومعلوماتك الطبية.')}</p>
${k.banner('ack', L('Rania Khoury is responding', 'رانيا خوري تستجيب'), L(`Opened your link at ${m('14:03')} · calling you`, `فتحت الرابط الساعة ${m('14:03')} · تتصل بك`), { style: 'margin-top:16px;' })}
<div style="margin-top:12px">${impact}${place}</div>
<h2 style="padding:12px 0 8px;border-top:1px solid ${c.line};${t(13, 600, c.ink2)}">${L('Who was notified, in order', 'من تم تنبيههم، بالترتيب')}</h2>
${who(L('R', 'ر'), 'ack', L('Rania Khoury', 'رانيا خوري'), 'SMS', L('Responding', 'تستجيب'), c.skyInk, 600, '14:03')}
${who(L('F', 'ف'), 'ok', L('Dr Fadi Nassar', 'د. فادي نصار'), 'SMS', L('Delivered', 'وصل'), c.ink2, 400, '14:03')}
${who(L('J', 'ج'), 'off', L('Joseph Abi Nader', 'جوزيف أبي نادر'), 'SMS', L('Not needed yet', 'لم يُنبَّه بعد'), c.ink3, 400, '—')}
</div>
<div style="flex:none;display:flex;flex-direction:column;gap:8px;padding:12px 20px 24px;border-top:1px solid ${c.line}">
<button type="button" style="height:64px;display:flex;align-items:center;justify-content:center;gap:12px;border-radius:8px;border:1px solid ${c.brand};background:${c.brand};color:#FFFFFF">${ic('phone', '#FFFFFF', 28)}<span style="display:flex;flex-direction:column;align-items:flex-start"><span style="font-size:20px;line-height:26px;font-weight:600">${L(`Call ${m('140')}`, `اتصل بالرقم ${m('140')}`)}</span><span style="font-size:13px;line-height:18px;font-weight:400">${L('Lebanese Red Cross', 'الصليب الأحمر اللبناني')}</span></span></button>
${k.btn(L('I’m safe now', 'أنا بأمان الآن'), 'secondary', { to: k.to('safety') })}
</div>`);
}

export default {
  safety: {
    title: 'Safety home',
    render(k) {
      const { c, L, t, m, ic } = k;
      const line = (icon, main, sub) => `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid ${c.safeLine}">${ic(icon, c.safeInk, 20)}<span style="flex:1;min-width:0;${t(15, 500, c.ink)}">${main}</span><span style="${t(13, 400, c.ink2)}">${sub}</span></div>`;
      const tile = (icon, label, sub, id) => `<a href="${k.to(id)}" style="display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-height:84px;padding:12px;border-radius:12px;border:1px solid ${c.line};background:${c.surf}">${ic(icon, c.brandInk)}<span style="${t(15, 500, c.ink)}">${label}</span><span style="margin-top:-4px;${t(12, 400, c.ink3)}">${sub}</span></a>`;
      const ev = (icon, title, status, time) => k.row(`${ic(icon, c.ink2)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${title}</div>${status}</div>${m(time, t(13, 400, c.ink3))}`, { h: 56, pad: '0', to: k.to('alerts') });
      return k.screen(`${k.safe()}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:12px 20px 0">
<div style="display:flex;align-items:center;justify-content:space-between"><h1 style="${t(24, 600, c.ink)}">${L('Safety', 'الأمان')}</h1>${k.wordmark(15, c.ink3)}</div>
<div style="margin-top:12px;padding:16px 16px 8px;border-radius:12px;background:${c.safeWash};border:1px solid ${c.safeLine}">
<div style="display:flex;align-items:flex-start;gap:12px;padding-bottom:12px">${ic('shieldFill', c.safeInk, 28, { bg: c.safeWash })}<div style="flex:1;min-width:0"><div style="${t(20, 600, c.ink)}">${L('You’re protected', 'أنت محميّ')}</div><div style="margin-top:2px;${t(13, 400, c.ink2)}">${L('Crash detection and SOS are ready, even with the app closed.', 'رصد الحوادث ونداء SOS جاهزان، حتى والتطبيق مغلق.')}</div></div></div>
${line('car', L('Crash detection', 'رصد الحوادث'), L('Starts when you drive', 'يبدأ عند القيادة'))}
${line('siren', L('SOS', 'نداء SOS'), L(`App, or power button ${m('×5')}`, `التطبيق، أو زر التشغيل ${m('×5')}`))}
${line('phone', L(`${m('3')} emergency contacts`, `${m('3')} جهات اتصال طوارئ`), L('Rania first', 'رانيا أولاً'))}
</div>
${k.sec(L('When you’re out alone', 'عندما تكون وحدك'), { pad: '20px 0 8px' })}
<div style="display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:8px">
${tile('clock', L('Check-in timer', 'مؤقّت تسجيل الوصول'), L('Alerts if you don’t arrive', 'ينبّه إن لم تصل'), 'checkin')}
${tile('share', L('Share live location', 'مشاركة الموقع مباشرة'), L('For an hour, or until you stop', 'لساعة، أو حتى توقفها'), 'shareLive')}
${tile('car', L('Start a drive', 'بدء القيادة'), L('Crash detection on now', 'تشغيل رصد الحوادث الآن'), 'drive')}
${tile('siren', L('Ways to raise an alert', 'طرق إطلاق التنبيه'), L('Silent SOS, power button', 'نداء صامت، زر التشغيل'), 'sosSettings')}
</div>
${k.sec(L('Recent', 'الأحدث'), { pad: '20px 0 4px', action: k.link(L('See all', 'عرض الكل'), k.to('alerts')) })}
${ev('clock', L('Check-in · arrived home', 'تسجيل الوصول · وصلت إلى المنزل'), k.status('resolved', L('Resolved · Safe', 'انتهى · بأمان')), '22:41')}
${ev('car', L(`Drive · ${m('34 min')}, no incidents`, `قيادة · ${m('34')} د، بلا حوادث`), k.status('resolved', L('Protected the whole way', 'محميّ طوال الطريق')), '08:46')}
</div>
${k.tabbar('safety')}`);
    },
  },

  checkin: {
    title: 'Check-in timer, set up',
    render(k) {
      const { c, t, m, ic } = k;
      const seg = (label, on) => `<button type="button" aria-pressed="${on}" style="flex:1;height:44px;border-radius:8px;border:${on ? `2px solid ${c.brand}` : `1px solid ${c.line2}`};background:${on ? c.brandWash : c.surf};${t(15, on ? 600 : 400, c.ink)}">${label}</button>`;
      const step = (n, html) => `<div style="display:flex;align-items:flex-start;gap:12px;padding:8px 0;border-top:1px solid ${c.line}">${m(n, `width:16px;flex:none;${t(15, 500, c.ink3)}`)}<span style="flex:1;${t(15, 400, c.ink)}">${html}</span></div>`;
      return k.screen(`${k.safe()}${k.nav('Check-in timer', { back: k.to('safety') })}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:16px;padding:4px 20px 0">
<p style="${t(15, 400, c.ink2)}">Walking home late, a first date, a taxi at night. If you don’t check in on time, your contacts get your last location.</p>
${k.field('Where are you going?', k.input('Walking home from Mar Mikhael'), { hint: 'Optional. Your contacts see this only if you don’t check in.' })}
<div role="group" aria-label="Check in within"><span style="display:block;margin-bottom:6px;${t(13, 500, c.ink2)}">Check in within</span><div style="display:flex;gap:8px">${seg(`${m('15')} min`, false)}${seg(`${m('30')} min`, true)}${seg(`${m('1')} h`, false)}${seg(`${m('2')} h`, false)}</div>
<span style="display:block;margin-top:6px;${t(13, 400, c.ink3)}">You’ll be asked to check in by ${m('22:45')}.</span></div>
<div><h2 style="padding-bottom:4px;${t(13, 600, c.ink2)}">If you don’t check in</h2>
${step('1', `A ${m('60 s')} countdown gives you one last chance to answer.`)}
${step('2', 'Rania Khoury gets an SMS with your last location.')}
${step('3', 'Your other contacts follow, in order.')}</div>
${k.row(`${ic('share', c.ink2)}<span style="flex:1;${t(15, 400, c.ink)}">Share my live location with Rania while the timer runs</span>${k.toggle(true, 'Share my live location with Rania while the timer runs')}`, { h: 64, pad: '0' })}
</div>
<div style="flex:none;padding:12px 20px 24px">${k.btn('Start check-in timer', 'primary', { icon: 'clock', to: k.to('checkinActive') })}</div>`);
    },
  },

  checkinActive: {
    title: 'Check-in timer, running',
    render(k) {
      const { c, L, t, m, rtl } = k;
      return k.screen(`${k.safe()}${k.nav(L('Check-in timer', 'مؤقّت تسجيل الوصول'), { back: k.to('safety') })}
<div style="position:relative;height:200px;flex:none;overflow:hidden;border-top:1px solid ${c.line};border-bottom:1px solid ${c.line}">
${k.map(390, 200, { vb: '150 40 390 200' })}
${k.meDot(170, 92)}
</div>
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:16px 20px 0">
${k.status('ack', L('Sharing live with Rania Khoury', 'مشاركة مباشرة مع رانيا خوري'))}
<div style="margin-top:16px;${t(15, 400, c.ink2)}">${L(`Check in by ${m('22:45')}`, `سجّل وصولك قبل ${m('22:45')}`)}</div>
<div class="mono" role="timer" aria-label="${L('24 minutes 18 seconds left', 'تبقّت 24 دقيقة و18 ثانية')}" style="font-size:96px;line-height:100px;font-weight:500;letter-spacing:-0.02em;color:${c.ink};text-align:${rtl ? 'right' : 'left'}">24:18</div>
<div style="margin-top:4px;${t(15, 400, c.ink)}">${L('Walking home from Mar Mikhael', 'عائد إلى المنزل سيراً من مار مخايل')}</div>
<div style="flex:1"></div>
</div>
<div style="flex:none;display:flex;flex-direction:column;gap:8px;padding:12px 20px 24px">
${k.btn(L('I’ve arrived safely', 'وصلت بأمان'), 'primary', { icon: 'check', to: k.to('safety') })}
<div style="display:flex;gap:8px">${k.btn(L(`Add ${m('15 min')}`, `أضف ${m('15')} د`), 'secondary', { icon: 'plus', flex: '1', style: 'padding:0 8px;' })}${k.btn(L('Get help now', 'أحتاج مساعدة'), 'secondary', { icon: 'siren', flex: '1', style: 'padding:0 8px;', to: k.to('sos') })}</div>
</div>`);
    },
  },

  shareLive: {
    title: 'Share live location',
    render(k) {
      const { c, t, m } = k;
      const box = (on) => `<span aria-hidden="true" style="width:24px;height:24px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:4px;${on ? `background:${c.brand}` : `border:1.5px solid ${c.fieldLine}`}">${on ? k.ic('check', '#FFFFFF', 16) : ''}</span>`;
      const person = (ch, name, rel, on) => `<button type="button" role="checkbox" aria-checked="${on}" style="display:flex;align-items:center;gap:12px;width:100%;height:56px;padding:0;border:0;border-top:1px solid ${c.line};background:transparent;text-align:start">${k.avatar(ch, on ? 'ack' : 'resolved', 32)}<span style="flex:1;min-width:0;${t(15, 500, c.ink)}">${name}<span style="${t(13, 400, c.ink3)}"> · ${rel}</span></span>${box(on)}</button>`;
      const seg = (label, on) => `<button type="button" aria-pressed="${on}" style="flex:1;height:44px;border-radius:8px;border:${on ? `2px solid ${c.brand}` : `1px solid ${c.line2}`};background:${on ? c.brandWash : c.surf};${t(13, on ? 600 : 400, c.ink)}">${label}</button>`;
      return k.screen(`${k.safe()}${k.nav('Share live location', { back: k.to('safety') })}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:4px 20px 0">
<p style="${t(15, 400, c.ink2)}">The people you choose can follow you on a map until the time runs out or you stop. No alert is sent.</p>
<h2 style="margin-top:20px;padding-bottom:8px;${t(13, 600, c.ink2)}">With</h2>
${person('R', 'Rania Khoury', 'Sister', true)}
${person('F', 'Dr Fadi Nassar', 'Family doctor', false)}
${person('J', 'Joseph Abi Nader', 'Neighbour', false)}
<h2 style="margin-top:20px;padding-bottom:8px;${t(13, 600, c.ink2)}">For</h2>
<div role="group" aria-label="For how long" style="display:flex;gap:8px">${seg(m('1 h'), true)}${seg(m('4 h'), false)}${seg('Until I stop', false)}</div>
<div style="flex:1"></div>
</div>
<div style="flex:none;display:flex;flex-direction:column;gap:12px;padding:12px 20px 24px">
${k.banner('info', 'They don’t need the app', 'They get an SMS with a link that opens a live map in any browser.')}
${k.btn('Start sharing', 'primary', { icon: 'share', to: k.to('safety') })}
</div>`);
    },
  },

  sosSettings: {
    title: 'Ways to raise an alert',
    render(k) {
      const { c, t, m, ic } = k;
      const opt = (icon, main, sub, ctl) => k.row(`${ic(icon, c.ink2)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${main}</div><div style="${t(13, 400, c.ink3)}">${sub}</div></div>${ctl}`, { h: 68, pad: '0' });
      const always = `<span style="${t(13, 500, c.ink3)}">Always on</span>`;
      return k.screen(`${k.safe()}${k.nav('Ways to raise an alert', { back: k.to('safety') })}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:4px 20px 0">
<p style="padding-bottom:12px;${t(15, 400, c.ink2)}">Each one sends the same alert to your contacts. Keep on the ones you could reach in a hurry, or without being seen.</p>
${opt('siren', 'SOS button in the app', `Hold for ${m('2 s')}`, always)}
${opt('mobile', `Press the power button ${m('5')} times`, 'Works with the screen locked', k.toggle(true, 'Press the power button 5 times'))}
${opt('eye', 'Silent SOS', 'No alarm, no sound, the screen stays as it was', k.toggle(true, 'Silent SOS'))}
${opt('watch', 'Hold the side button on my watch', 'Pair a watch to use this', k.toggle(false, 'Hold the side button on my watch'))}
<h2 style="padding:20px 0 4px;${t(13, 600, c.ink2)}">After an alert is sent</h2>
${opt('medical', 'Send my medical info with it', `Blood type ${m('O+')}, allergies, medications`, k.toggle(true, 'Send my medical info with it'))}
${opt('phone', `Offer to call ${m('140')}`, 'Shows the Red Cross button straight away', k.toggle(true, 'Offer to call 140'))}
</div>
<div style="flex:none;padding:12px 20px 24px">${k.banner('info', 'False alarm?', 'Tap “I’m safe now” and everyone alerted gets a follow-up saying you’re fine.')}</div>`);
    },
  },

  soloSos: { title: 'SOS sent, your contacts alerted', render: (k) => soloAlert(k, 'sos') },
  crashSent: { title: 'Crash alert sent, your contacts alerted', render: (k) => soloAlert(k, 'crash') },

  contactView: {
    title: 'What an emergency contact sees (web link, no app)',
    render(k) {
      const { c, t, m, ic } = k;
      const cell = (label, value) => `<div><div style="${t(12, 400, c.ink2)}">${label}</div><div style="${t(15, 500, c.ink)}">${value}</div></div>`;
      return k.screen(`${k.safe()}
<div style="flex:none;display:flex;align-items:center;gap:8px;height:36px;margin:0 12px 8px;padding:0 12px;border-radius:8px;background:${c.surf2};border:1px solid ${c.line}">${ic('lock', c.ink3, 16)}<span class="mono" style="${t(13, 400, c.ink2)}">sanad.app/a/K7Q2-9XM</span></div>
<div role="alert" style="flex:none;display:flex;align-items:flex-start;gap:12px;padding:14px 20px;background:${c.signalDeep};color:#FFFFFF">
${ic('warn', '#FFFFFF', 24)}
<div style="flex:1;min-width:0"><div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;font-size:17px;line-height:24px;font-weight:600"><span>Karim Haddad may need help</span>${m('02:14', 'font-weight:500')}</div><div style="font-size:15px;line-height:20px;font-weight:400">Possible car crash — no answer to the countdown</div></div>
</div>
<div style="position:relative;height:170px;flex:none;overflow:hidden;border-bottom:1px solid ${c.line}">
${k.map(390, 170, { vb: '-40 240 390 170' })}
${k.marker(150, 70, 'K', 'emergency', { label: 'Karim Haddad, emergency' })}
</div>
<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding:12px 20px 0">
<div style="display:flex;align-items:flex-start;gap:10px">${ic('pin', c.ink2, 20)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">Corniche al-Mazraa, Beirut</div><div style="${t(13, 400, c.ink2)}">Eastbound · updated ${m('10 s')} ago</div></div>${k.link('Directions')}</div>
<div style="display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:12px;background:${c.card};border:1px solid ${c.line}">
<h2 style="${t(13, 600, c.ink2)}">Medical information</h2>
<div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px">${cell('Blood type', m('O+'))}${cell('Conditions', 'Asthma')}${cell('Allergies', 'Penicillin')}</div>
</div>
<p style="${t(12, 400, c.ink3)}">You’re seeing this because Karim listed you as an emergency contact. You don’t need the app. The link stops working when the alert ends.</p>
</div>
<div style="flex:none;display:flex;flex-direction:column;gap:8px;padding:12px 20px 24px;border-top:1px solid ${c.line};background:${c.surf}">
${k.btn('I’m responding', 'primary')}
<div style="display:flex;gap:8px">${k.btn('Call Karim', 'secondary', { icon: 'phone', flex: '1', style: 'padding:0 8px;' })}${k.btn(`Call ${m('140')}`, 'secondary', { icon: 'phone', flex: '1', style: 'padding:0 8px;' })}</div>
</div>`);
    },
  },
};
