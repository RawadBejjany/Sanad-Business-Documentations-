// 1 · Onboarding (9 steps) and the app-name component every screen imports.
import { FONT, FONT_AR } from './core.mjs';

const TOTAL = 9;

function onb(k, n, o) {
  const { c, L, t, ic } = k;
  const segs = Array.from({ length: TOTAL }, (_, i) => `<span style="flex:1;height:3px;border-radius:2px;background:${i < n ? c.brand : c.line}"></span>`).join('');
  return k.screen(`${k.safe()}
<div style="height:48px;flex:none;display:flex;align-items:center;gap:4px;padding-inline:${o.back ? '8px' : '20px'} 20px">
${o.back ? `<a href="${k.to(o.back)}" aria-label="${L('Back', 'رجوع')}" style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center">${ic('arrowL', c.ink, 24, { flip: true })}</a>` : ''}
<div style="flex:1;display:flex;align-items:center">${k.wordmark(17)}</div>
<span class="mono" style="${t(13, 400, c.ink3)}">${n} / ${TOTAL}</span>
</div>
<div aria-hidden="true" style="display:flex;gap:4px;flex:none;padding:0 20px">${segs}</div>
<div style="flex:1;min-height:0;display:flex;flex-direction:column;padding:28px 20px 0">
<h1 style="${t(24, 600, c.ink)}">${o.title}</h1>
${o.lead ? `<p style="margin-top:8px;${t(15, 400, c.ink2)}">${o.lead}</p>` : ''}
<div style="margin-top:24px;display:flex;flex-direction:column;gap:16px">${o.body}</div>
</div>
<div style="flex:none;display:flex;flex-direction:column;gap:4px;padding:16px 20px 24px">${k.btn(o.primary, 'primary', { to: k.to(o.next) })}${o.secondary || ''}</div>`);
}

function perm(k, n, o) {
  const { c, t, ic } = k;
  const list = (title, icon, col, items) => `<div><h2 style="padding-bottom:6px;${t(13, 600, c.ink2)}">${title}</h2>${items.map((x) => `<div style="display:flex;align-items:flex-start;gap:10px;padding:9px 0;border-top:1px solid ${c.line}">${ic(icon, col, 20)}<span style="flex:1;${t(15, 400, c.ink)}">${x}</span></div>`).join('')}</div>`;
  return onb(k, n, {
    back: o.back, title: o.title, lead: o.lead,
    body: `${list(o.yesTitle, 'check', c.brandInk, o.yes)}${list(o.noTitle, 'x', c.ink3, o.no)}${o.extra || ''}`,
    primary: o.primary, next: o.next,
    secondary: k.btn('Not now', 'ghost', { to: k.to(o.next), h: 44 }),
  });
}

export default {
  lang: {
    title: 'Onboarding, language',
    render(k) {
      const { c, t, ic } = k;
      const opt = (on) => `height:76px;display:flex;align-items:center;gap:12px;padding:0 16px;border-radius:12px;border:${on ? `2px solid ${c.brand}` : `1px solid ${c.line2}`};background:${on ? c.brandWash : c.surf};text-align:start;`;
      return onb(k, 1, {
        title: `<span style="display:block">Choose your language</span><span lang="ar" dir="rtl" style="display:block;text-align:right;font-family:${FONT_AR}">اختر لغتك</span>`,
        lead: 'Crash and fall detection, family location and SOS, made for Lebanon.',
        body: `<div role="radiogroup" aria-label="Language" style="display:flex;flex-direction:column;gap:12px">
<button type="button" role="radio" aria-checked="true" style="${opt(true)}"><span style="flex:1"><span style="display:block;${t(20, 500, c.ink)}">English</span><span style="display:block;${t(13, 400, c.ink2)}">Use the app in English</span></span>${ic('check', c.brandInk)}</button>
<button type="button" role="radio" aria-checked="false" lang="ar" dir="rtl" style="${opt(false)}font-family:${FONT_AR}"><span style="flex:1"><span style="display:block;${t(20, 500, c.ink)}">العربية</span><span style="display:block;${t(13, 400, c.ink2)}">استخدم التطبيق باللغة العربية</span></span></button>
</div>
<p style="${t(13, 400, c.ink3)}">You can change this later in Me, under Language.</p>`,
        primary: 'Continue', next: 'phone',
      });
    },
  },

  phone: {
    title: 'Onboarding, phone number',
    render(k) {
      const { L } = k;
      return onb(k, 2, {
        back: 'lang',
        title: L('What’s your mobile number?', 'ما رقم هاتفك المحمول؟'),
        lead: L('We’ll text you a 6-digit code to confirm it’s you. Your family finds you in the app by this number.', 'سنرسل إليك رمزاً من 6 أرقام للتأكد من هويتك. عائلتك تجدك في التطبيق عبر هذا الرقم.'),
        body: k.field(L('Mobile number', 'رقم الهاتف المحمول'), k.phone('70 123 456', { focus: true }), { hint: L('Lebanese numbers only. Never shared outside your family.', 'أرقام لبنانية فقط. لا نشاركه مع أحد خارج عائلتك.') }),
        primary: L('Send code', 'إرسال الرمز'), next: 'code',
      });
    },
  },

  code: {
    title: 'Onboarding, SMS code',
    render(k) {
      const { c, t, m } = k;
      const boxes = '482913'.split('').map((d, i) => `<input type="text" inputmode="numeric" maxlength="1" value="${d}" aria-label="Digit ${i + 1} of 6" class="mono" style="width:50px;height:60px;padding:0;text-align:center;border-radius:8px;border:${i === 5 ? `2px solid ${c.brand}` : `1px solid ${c.fieldLine}`};background:${c.surf};font-size:24px;font-weight:500;color:${c.ink}">`).join('');
      return onb(k, 3, {
        back: 'phone',
        title: 'Enter the 6-digit code',
        lead: `Sent by SMS to ${m('+961 70 123 456')}. ${k.link('Change number', k.to('phone'))}`,
        body: `<div role="group" aria-label="Verification code"><span style="display:block;margin-bottom:6px;${t(13, 500, c.ink2)}">Verification code</span><div dir="ltr" style="display:flex;gap:8px">${boxes}</div></div>
<p style="${t(13, 400, c.ink3)}">Didn’t get it? You can resend in ${m('0:42')}</p>`,
        primary: 'Verify', next: 'profile',
      });
    },
  },

  profile: {
    title: 'Onboarding, name and photo',
    render(k) {
      const { c, t, ic } = k;
      return onb(k, 4, {
        back: 'code',
        title: 'Your name and photo',
        lead: 'This is how your family and your emergency contacts will see you.',
        body: `<div style="display:flex;align-items:center;gap:16px">
<div aria-hidden="true" style="width:96px;height:96px;flex:none;border-radius:50%;border:1px dashed ${c.fieldLine};background:${c.surf2};display:flex;align-items:center;justify-content:center">${ic('user', c.ink3, 40)}</div>
<div style="flex:1;display:flex;flex-direction:column;align-items:flex-start;gap:8px">${k.btn('Add photo', 'secondary', { icon: 'camera', h: 44 })}<span style="${t(13, 400, c.ink3)}">Optional. Helps family and responders recognise you.</span></div>
</div>
${k.field('First name', k.input('Karim'))}
${k.field('Family name', k.input('Haddad'))}`,
        primary: 'Continue', next: 'medical',
      });
    },
  },

  medical: {
    title: 'Onboarding, medical information',
    render(k) {
      const { c, t } = k;
      const types = ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−'];
      const key = (x) => `<button type="button" role="radio" aria-checked="${x === 'O+'}" class="mono" style="height:44px;border-radius:8px;border:${x === 'O+' ? `2px solid ${c.brand}` : `1px solid ${c.line2}`};background:${x === 'O+' ? c.brandWash : c.surf};font-size:15px;font-weight:${x === 'O+' ? 600 : 400};color:${c.ink}">${x}</button>`;
      return onb(k, 5, {
        back: 'profile',
        title: 'Medical information',
        lead: 'Optional. Shown to your family and to responders only during an emergency.',
        body: `<div role="radiogroup" aria-label="Blood type"><span style="display:block;margin-bottom:6px;${t(13, 500, c.ink2)}">Blood type</span><div style="display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:8px">${types.map(key).join('')}</div></div>
${k.field('Conditions', k.input('Asthma'))}
${k.field('Allergies', k.input('Penicillin'))}
${k.field('Medications', k.input('Salbutamol inhaler'))}`,
        primary: 'Continue', next: 'contact',
        secondary: k.btn('Skip for now', 'ghost', { to: k.to('contact'), h: 44 }),
      });
    },
  },

  contact: {
    title: 'Onboarding, emergency contact',
    render(k) {
      return onb(k, 6, {
        back: 'medical',
        title: 'Add an emergency contact',
        lead: 'Someone we alert if you don’t respond after a crash, a fall or an SOS. At least one is required.',
        body: `${k.field('Full name', k.input('Rania Khoury'))}
${k.field('Mobile number', k.phone('3 555 012'))}
${k.field('Relationship', k.select(['Sister', 'Brother', 'Parent', 'Partner', 'Friend', 'Neighbour', 'Doctor']))}
${k.btn('Choose from phone contacts', 'secondary', { icon: 'user', h: 44 })}
${k.banner('info', 'They don’t need the app', 'Your contact gets an SMS with your location and a link to follow what happens.')}`,
        primary: 'Save and continue', next: 'permLocation',
      });
    },
  },

  permLocation: {
    title: 'Onboarding, location permission',
    render: (k) => perm(k, 7, {
      back: 'contact',
      title: 'Allow location, always',
      lead: 'So your family can find you after a crash or a fall, even when the app is closed and the phone is in your pocket.',
      yesTitle: 'What it is used for',
      yes: ['Showing you on your family’s map', 'Safe zone arrivals and departures', 'Sending your position with an SOS'],
      noTitle: 'What never happens',
      no: ['Your location is never sold or shared', 'No one outside your family circle sees it'],
      extra: k.banner('info', 'Two system prompts follow', 'Choose “Allow While Using App”, then “Change to Always Allow”.'),
      primary: 'Continue', next: 'permNotify',
    }),
  },

  permNotify: {
    title: 'Onboarding, notifications permission',
    render: (k) => perm(k, 8, {
      back: 'permLocation',
      title: 'Allow notifications',
      lead: 'So an alert about someone in your family reaches you straight away, with sound.',
      yesTitle: 'You will be notified when',
      yes: ['Someone presses SOS', 'A crash or a fall gets no response', 'Someone enters or leaves a safe zone you chose'],
      noTitle: 'You will not get',
      no: ['Marketing, tips or reminders'],
      primary: 'Continue', next: 'permMotion',
    }),
  },

  permMotion: {
    title: 'Onboarding, motion sensors permission',
    render: (k) => perm(k, 9, {
      back: 'permNotify',
      title: 'Allow motion sensors',
      lead: 'The phone’s motion sensors are how a crash or a hard fall is recognised. Without them, neither can be detected.',
      yesTitle: 'How it works',
      yes: ['Motion is analysed on your phone', `A detected impact starts a ${k.m('30 s')} countdown`, 'Answer “I’m OK” and nothing is sent'],
      noTitle: 'What never happens',
      no: ['Motion data is not uploaded unless an incident is detected'],
      primary: 'Allow and finish', next: 'home',
    }),
  },

  wordmark: {
    file: 'Wordmark', frame: 'App name: rename it here', title: 'App name', w: 200, h: 64, bare: true,
    render: () => ({
      html: `<span style="display:inline-block;white-space:nowrap;font-family:${FONT};font-weight:600;letter-spacing:-0.01em;line-height:1.3;font-size:{{px}};color:{{tone}}"><sc-if value="{{latin}}" hint-placeholder-val="{{ true }}"><span>Sanad</span></sc-if><sc-if value="{{arabic}}" hint-placeholder-val="{{ false }}"><span lang="ar" style="font-family:${FONT_AR};letter-spacing:0">سند</span></sc-if></span>`,
      props: { tone: { editor: 'color', default: '#101D36' }, size: { editor: 'int', default: 20, min: 12, max: 64, unit: 'px' }, ar: { editor: 'boolean', default: false } },
      logic: `class Component extends DCLogic {
renderVals() {
const ar = this.props.ar === true || this.props.ar === 'true';
return { tone: this.props.tone ?? '#101D36', px: (this.props.size ?? 20) + 'px', latin: !ar, arabic: ar };
}
}`,
    }),
  },
};
