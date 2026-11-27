const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, addRunToCell, balanced } = require("./lib");
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const txt = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&apos;/g, "'").trim();
const run = t => `<w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
const die = m => { console.log(m + " — nothing saved"); process.exit(1); };
const once = (x, o, n) => { if (x.split(o).length !== 2) die("not found exactly once: " + o.slice(0, 70)); return x.replace(o, n); };

// ---- 4.2 fixes ----
const adminOld = "Members of the Sanad team who manage users and devices, monitor alert delivery and incidents, and provide customer support through the admin dashboard.";
const adminNew = "Members of the Sanad team responsible for keeping the platform working as it should. They manage accounts and devices, monitor system performance and alert delivery, fix technical issues and provide customer support. They do not receive, handle or forward emergencies: alerts go directly from the user to their chosen contacts.";
const newRows = [
  ["Bracelet users (later phase)", "Children, elderly people and individuals who wear the Sanad bracelet. They send an SOS by holding its button, without taking out their phone, and the bracelet can raise an alert automatically when it detects a fall."],
  ["Organizations (later phase)", "Schools, insurance companies, NGOs, security companies and employers that offer Sanad to their students, clients or staff. They manage their members' accounts through an organization dashboard, within the limits of each member's consent."],
];
// ---- 4.1 fix ----
const dashOld = "An internal tool for the Sanad team to manage users, devices and incidents, monitor alert delivery and provide customer support.";
const dashNew = "An internal tool for the Sanad team to manage users and devices, monitor the platform and alert delivery, and provide customer support. The team keeps the system running; it does not handle emergencies.";
// ---- 4.3 ----
const intro43 = "Sanad's features are grouped into four modules, plus a set of features shared by all users. Modules are released in phases, so that each one can be tested with real users before the next is added.";
const modules = {
  "Individual SOS": ["SOS button with a 10-second hold to avoid accidental alerts; live location sent to trusted contacts; discreet alert option; check-in timer that alerts contacts if the user does not confirm they are safe. Later: SOS from the Sanad bracelet.", "MVP (launch)"],
  "Driver Safety": ["Accident detection using the phone's sensors; 30-second countdown with sound and vibration and an \"I'm OK\" button to cancel; alert with location to contacts if the driver does not respond; trip history and speed. Later: Sanad car device and Android Auto / Apple CarPlay.", "Phase 2"],
  "Family Safety": ["Family groups by invitation, with each member's consent; live location of family members; safe zones with arrival and departure alerts; restricted zones; speed alerts when a teen is driving; low battery alerts; family web dashboard.", "Around 3 months after launch"],
  "Elderly Wellbeing": ["Daily \"I'm OK\" check-ins; inactivity alerts when no movement is detected for a set time; fall detection through the phone and later the bracelet; medication reminders; remote follow-up for relatives, including those abroad.", "Phase 3"],
  "Common features": ["Emergency contacts in priority order; medical profile (blood type, allergies, conditions, medication) shared with contacts during an alert; alert history; SMS fallback when mobile data is unavailable; privacy and consent controls; Arabic and English.", "MVP (launch)"],
};

(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");

  // 4.2: admin text, then add rows after the admin row
  x = once(x, adminOld, adminNew);
  x = once(x, dashOld, dashNew);
  const ai = x.indexOf(esc(adminNew).slice(0, 60));
  const rs = x.lastIndexOf("<w:tr ", ai) > x.lastIndexOf("<w:tr>", ai) ? x.lastIndexOf("<w:tr ", ai) : x.lastIndexOf("<w:tr>", ai);
  const re = x.indexOf("</w:tr>", ai) + 7;
  const adminRow = x.slice(rs, re);
  const labelText = "Admins / operators";
  if (adminRow.split(">" + labelText + "<").length !== 2) die("admin label not found as one run");
  const clones = newRows.map(([label, desc]) => adminRow
    .replace(/ w14:paraId="[^"]*"/g, "").replace(/ w14:textId="[^"]*"/g, "")
    .replace(">" + labelText + "<", ">" + esc(label) + "<")
    .replace(esc(adminNew), esc(desc))).join("");
  x = x.slice(0, re) + clones + x.slice(re);

  // 4.3: intro + table
  const g = findPara(x, "Individual SOS, Driver Safety, Family Safety, Elderly Wellbeing, and the features common to all users.");
  if (g.length !== 1) die("4.3 guidance found " + g.length + " times");
  x = x.slice(0, g[0][0]) + `<w:p><w:r><w:t xml:space="preserve">${esc(intro43)}</w:t></w:r></w:p>` + x.slice(g[0][1]);
  const ts = x.indexOf("<w:tbl>", g[0][0]), te = x.indexOf("</w:tbl>", ts) + 8;
  let tbl = x.slice(ts, te), filled = 0;
  tbl = tbl.replace(/<w:tr[ >][\s\S]*?<\/w:tr>/g, row => {
    const cells = row.match(/<w:tc>[\s\S]*?<\/w:tc>/g);
    if (!cells || cells.length < 3) return row;
    const m = modules[txt(cells[0])];
    if (!m || txt(cells[1]) || txt(cells[2])) return row;
    filled++;
    return row.replace(cells[1], addRunToCell(cells[1], run(m[0]))).replace(cells[2], addRunToCell(cells[2], run(m[1])));
  });
  if (filled !== 5) die("4.3 filled " + filled + " of 5 rows");
  x = x.slice(0, ts) + tbl + x.slice(te);

  if (!balanced(x)) die("tag balance check failed");
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
