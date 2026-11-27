// Car accident (launch module): the glanceable view while driving and the crash detection settings.
// The crash countdown is `countdown` in s4-emergency.mjs; the alert that follows is `crashSent` in s7-personal.mjs.

export default {
  driveActive: {
    title: 'Driving, crash detection on',
    render(k) {
      const { c, L, t, m, ic, rtl } = k;
      return k.screen(`${k.safe()}
<div style="flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 20px 0">
${k.status('ok', L('Crash detection is on', 'رصد الحوادث مفعّل'), `font-size:15px;line-height:20px;font-weight:600;color:${c.safeInk};`)}
${m('08:35', t(15, 400, c.ink2))}
</div>
<div style="flex:none;padding:16px 20px 16px">
<div style="${t(15, 400, c.ink2)}">${L('Driving for', 'مدة القيادة')}</div>
<div class="mono" style="font-size:96px;line-height:100px;font-weight:500;letter-spacing:-0.02em;color:${c.ink};text-align:${rtl ? 'right' : 'left'}">23:10</div>
<div style="margin-top:4px;${t(13, 400, c.ink2)}">${L(`Started by itself at ${m('08:12')} · connected to your car`, `بدأ تلقائياً الساعة ${m('08:12')} · متصل بسيارتك`)}</div>
</div>
<div style="position:relative;flex:1;min-height:0;overflow:hidden;border-top:1px solid ${c.line};border-bottom:1px solid ${c.line}">
${k.map(390, 340, { vb: '40 160 390 340' })}
${k.meDot(182, 150)}
</div>
<div style="flex:none;display:flex;flex-direction:column;gap:12px;padding:12px 20px 24px">
<div style="display:flex;align-items:center;gap:10px">${ic('phone', c.ink2, 20)}<span style="flex:1;${t(13, 400, c.ink2)}">${L('If you crash, Rania Khoury is alerted first.', 'إن تعرّضت لحادث، تُنبَّه رانيا خوري أولاً.')}</span>${k.link(L('Change', 'تغيير'), k.to('contacts'), 'font-size:13px;')}</div>
<p style="${t(13, 400, c.ink3)}">${L('Eyes on the road. Sanad keeps working with the screen off.', 'انتبه للطريق. يواصل سند العمل والشاشة مطفأة.')}</p>
<div style="display:flex;gap:8px">${k.btn(L('Stop protection', 'إيقاف الحماية'), 'secondary', { flex: '1', to: k.to('drive') })}<a href="${k.to('sos')}" aria-label="${L('SOS. Opens the emergency button', 'SOS. يفتح زر الطوارئ')}" style="width:96px;height:52px;flex:none;display:flex;align-items:center;justify-content:center;border-radius:8px;background:${c.signal};color:#FFFFFF;font-size:24px;line-height:30px;font-weight:600;letter-spacing:0.04em"><span class="mono">SOS</span></a></div>
</div>`);
    },
  },

  driveSettings: {
    title: 'Crash detection settings',
    render(k) {
      const { c, t, m, ic } = k;
      const sw = (main, sub, on) => k.row(`<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${main}</div>${sub ? `<div style="${t(13, 400, c.ink3)}">${sub}</div>` : ''}</div>${k.toggle(on, main.replace(/<[^>]+>/g, ''))}`, { h: sub ? 64 : 52, pad: '0' });
      const go = (main, value, to) => k.row(`<span style="flex:1;min-width:0;${t(15, 500, c.ink)}">${main}</span><span style="${t(13, 400, c.ink2)}">${value}</span>${ic('caretR', c.ink3, 16, { flip: true })}`, { h: 52, pad: '0', to: to || '#' });
      const head = (title) => `<h2 style="padding:20px 0 4px;${t(13, 600, c.ink2)}">${title}</h2>`;
      return k.screen(`${k.safe()}${k.nav('Crash detection', { back: k.to('drive') })}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:0 20px">
${head('Start by itself')}
${sw('When my phone connects to my car', 'Bluetooth: Car audio', true)}
${sw(`When I drive faster than ${m('25 km/h')}`, 'Uses motion and location', true)}
${head('When a crash is detected')}
${go('Countdown before alerting', m('30 s'))}
${sw('Alarm at full volume, even on silent', '', true)}
${sw('Send my medical info with the alert', '', true)}
${go('Who is alerted', `${m('3')} contacts · Rania first`, k.to('contacts'))}
${head('Vehicle device (optional)')}
${go('Vehicle device', 'Not connected', k.to('devices'))}
</div>
<div style="flex:none;padding:12px 20px 24px">${k.banner('info', 'Your phone is enough', 'Its motion sensors recognise a hard impact. A vehicle device adds a second check.')}</div>`);
    },
  },
};
