// Elderly care: the caregiver's view of an older relative, and the simple mode on that relative's own phone.

export default {
  elder: {
    title: 'Elderly care, caregiver view',
    render(k) {
      const { c, t, m, ic } = k;
      const item = (icon, main, status, trail, to) => k.row(`${ic(icon, c.ink2)}<div style="flex:1;min-width:0"><div style="${t(15, 500, c.ink)}">${main}</div>${status}</div>${trail || ''}`, { h: 64, pad: '0', to });
      const caret = ic('caretR', c.ink3, 16, { flip: true });
      return k.screen(`${k.safe()}${k.nav('Elderly care', { back: k.to('family') })}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:4px 20px 0">
<div style="display:flex;align-items:center;gap:12px">${k.avatar('G', 'ok', 56)}<div style="flex:1;min-width:0"><div style="${t(20, 600, c.ink)}">Georges Haddad</div>${k.status('ok', `At Home · updated ${m('2 min')} ago`)}<div style="${t(13, 400, c.ink3)}">Age ${m('78')} · cared for by Maya and you</div></div></div>
<div style="display:flex;gap:8px;margin-top:16px">${k.btn('Call', 'primary', { icon: 'phone', flex: '1' })}${k.btn('See on map', 'secondary', { icon: 'pin', flex: '1', to: k.to('member') })}</div>
<h2 style="padding:20px 0 4px;${t(13, 600, c.ink2)}">Looking after him</h2>
${item('watch', 'Fall detection', k.status('ok', `On · watch connected · ${m('64%')}`), caret, k.to('devices'))}
${item('check', 'Daily check-in', k.status('ok', `He tapped “I’m fine today” at ${m('09:12')}`), caret, k.to('elderHome'))}
${item('clock', 'No-movement alert', `<div style="${t(13, 400, c.ink3)}">No movement for ${m('3 h')}, between ${m('08:00')} and ${m('22:00')}</div>`, k.toggle(true, 'No-movement alert'))}
${item('mobile', 'Simple mode on his phone', `<div style="${t(13, 400, c.ink3)}">Large buttons, three choices only</div>`, caret, k.to('elderHome'))}
<h2 style="padding:20px 0 4px;${t(13, 600, c.ink2)}">Recent</h2>
${item('pulse', `Possible fall · yesterday ${m('19:42')}`, k.status('resolved', 'Resolved · Safe — he answered “I’m OK”'), '', k.to('alerts'))}
${item('clock', `Check-in missed · Sun ${m('10:00')}`, k.status('resolved', `Resolved · Maya called him at ${m('10:20')}`), '', k.to('alerts'))}
</div>
<div style="flex:none;height:24px"></div>`);
    },
  },

  elderHome: {
    title: 'Elderly care, simple mode on their phone',
    render(k) {
      const { c, L, t, ic } = k;
      const call = (ch, name) => `<a href="#" style="height:88px;flex:none;display:flex;align-items:center;gap:16px;padding:0 20px;border-radius:12px;border:1px solid ${c.line2};background:${c.surf}">${k.avatar(ch, 'ok', 56)}<span style="flex:1;${t(24, 600, c.ink)}">${name}</span>${ic('phone', c.brandInk, 32)}</a>`;
      return k.screen(`${k.safe()}
<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding:12px 20px 24px">
<div style="display:flex;align-items:center;gap:12px;padding-bottom:8px">${ic('shieldFill', c.safeInk, 32, { bg: c.paper })}<div style="flex:1;min-width:0"><div style="${t(20, 600, c.ink)}">${L('Fall detection is on', 'رصد السقوط مفعّل')}</div><div style="${t(15, 400, c.ink2)}">${L('Your watch is connected', 'ساعتك متصلة')}</div></div></div>
<a href="${k.to('elder')}" style="height:136px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-radius:12px;background:${c.brand};color:#FFFFFF">${ic('check', '#FFFFFF', 40)}<span style="font-size:32px;line-height:38px;font-weight:600">${L('I’m fine today', 'أنا بخير اليوم')}</span><span style="font-size:15px;line-height:20px;font-weight:400">${L('Tap once a day. Maya is told.', 'اضغط مرة في اليوم. ستعرف مايا.')}</span></a>
${call(L('M', 'م'), L('Call Maya', 'اتصل بمايا'))}
${call(L('K', 'ك'), L('Call Karim', 'اتصل بكريم'))}
<div style="flex:1;min-height:8px"></div>
<a href="${k.to('sos')}" aria-label="${L('SOS. Opens the emergency button', 'SOS. يفتح زر الطوارئ')}" style="height:120px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:12px;background:${c.signal};color:#FFFFFF"><span class="mono" style="font-size:44px;line-height:48px;font-weight:600;letter-spacing:0.06em">SOS</span><span style="font-size:17px;line-height:24px;font-weight:500">${L('Opens the SOS button', 'يفتح زر الطوارئ')}</span></a>
</div>`);
    },
  },
};
