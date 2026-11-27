// 2 · Home (family map) — the entry artboard.
export default {
  home: {
    title: 'Home, family map',
    render(k) {
      const { c, L, t, ic } = k;
      const fam = k.family();
      return k.screen(`
<div style="position:absolute;left:0;top:0;width:390px;height:440px;overflow:hidden">
${k.map(390, 440)}
${k.zone(290, 250, 36, L('Home', 'المنزل'))}${k.zone(104, 262, 30, L('Work', 'العمل'))}${k.zone(170, 352, 32, L('School', 'المدرسة'))}
${k.meDot(236, 196)}
${fam.filter((p) => p.x).map((p) => k.marker(p.x, p.y, p.ch, p.kind, { to: k.to('member'), label: p.name })).join('\n')}
</div>
<div style="position:absolute;top:52px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:flex-start">
<a href="${k.to('family')}" style="height:44px;display:flex;align-items:center;gap:8px;padding:0 12px;border-radius:8px;background:${c.surf};border:1px solid ${c.line};box-shadow:${c.float};${t(15, 600, c.ink)}"><span>${L('Haddad family', 'عائلة حداد')}</span>${ic('caretD', c.ink2, 16)}</a>
<button type="button" aria-label="${L('Centre the map on me', 'توسيط الخريطة على موقعي')}" style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:8px;background:${c.surf};border:1px solid ${c.line};box-shadow:${c.float};padding:0">${ic('locate', c.ink)}</button>
</div>
<div style="position:absolute;left:0;right:0;bottom:86px;display:flex;flex-direction:column;background:${c.surf};border-radius:20px 20px 0 0;box-shadow:${c.sheet}">
${k.grabber()}
<div style="display:flex;align-items:baseline;justify-content:space-between;padding:4px 20px 12px">
<h1 style="${t(20, 600, c.ink)}">${L('Family', 'العائلة')}</h1>
${k.link(L('Manage', 'إدارة'), k.to('family'))}
</div>
${fam.map((p) => k.memberRow(p, k.to('member'))).join('\n')}
</div>
<div style="position:absolute;left:0;right:0;bottom:0">${k.tabbar('family')}</div>`);
    },
  },
};
