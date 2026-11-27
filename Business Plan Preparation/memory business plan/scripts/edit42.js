const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara } = require("./lib");
const intro = "Sanad serves several types of users, each with a different role in the platform. One person can hold more than one role, for example a parent who is also a driver.";
const roles = {
  "Drivers": "Protected by accident detection through their phone, and later through the Sanad car device. After a possible accident, a 30-second countdown lets them cancel a false alarm before their contacts are alerted. They can also raise a manual SOS at any time.",
  "Parents": "Create and manage the family group, follow their children's live location, set safe and restricted zones, and receive alerts when a child sends an SOS, enters a restricted zone or is in a car driving above a set speed.",
  "Kids / teens": "Share their location with their parents, with consent, and send an SOS by holding the button in the app or, in a later phase, on the Sanad bracelet.",
  "Individuals": "Raise an SOS discreetly, share their live location with trusted contacts and use a check-in timer when walking alone or travelling.",
  "Elderly people": "Confirm they are well through daily check-ins, are covered by fall and inactivity alerts, and have a simple SOS button. Family members can follow them from anywhere, including abroad.",
  "Emergency contacts": "Receive alerts with the user's location by push notification or SMS, even if they do not have the Sanad app, and confirm that they are responding.",
  "Admins / operators": "Members of the Sanad team who manage users and devices, monitor alert delivery and incidents, and provide customer support through the admin dashboard.",
};
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const txt = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  // 1. intro replaces the guidance paragraph
  const g = findPara(x, "Drivers, parents, kids, individuals, elderly people, emergency contacts and admins: what each one does in Sanad.");
  if (g.length !== 1) { console.log("guidance paragraph found " + g.length + " times"); process.exit(1); }
  x = x.slice(0, g[0][0]) + `<w:p><w:r><w:t xml:space="preserve">${esc(intro)}</w:t></w:r></w:p>` + x.slice(g[0][1]);
  // 2. the first table after that point
  const ts = x.indexOf("<w:tbl>", g[0][0]), te = x.indexOf("</w:tbl>", ts) + 8;
  let tbl = x.slice(ts, te), filled = 0;
  tbl = tbl.replace(/<w:tr[ >][\s\S]*?<\/w:tr>/g, row => {
    const cells = row.match(/<w:tc>[\s\S]*?<\/w:tc>/g);
    if (!cells || cells.length < 2) return row;
    const label = txt(cells[0]);
    if (!roles[label] || txt(cells[1]) !== "") return row;
    const pEnd = cells[1].lastIndexOf("</w:p>");
    const newCell = cells[1].slice(0, pEnd) + `<w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${esc(roles[label])}</w:t></w:r>` + cells[1].slice(pEnd);
    filled++;
    return row.replace(cells[1], newCell);
  });
  if (filled !== 7) { console.log("filled " + filled + " of 7 rows; nothing saved"); process.exit(1); }
  x = x.slice(0, ts) + tbl + x.slice(te);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved, rows filled: " + filled);
})();
