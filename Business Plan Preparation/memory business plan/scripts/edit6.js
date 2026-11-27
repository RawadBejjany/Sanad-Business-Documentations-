const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, addRunToCell, balanced } = require("./lib");
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const txt = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&apos;/g, "'").trim();
const die = m => { console.log(m + " — nothing saved"); process.exit(1); };
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = (k, v) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
const render = bl => bl.map(([t, k, v]) => t === "p" ? para(k) : bullet(k, v)).join("");
const cellRun = (t, bold) => {
  const hl = t.startsWith("?");
  const s = hl ? t.slice(1) : t;
  return `<w:r><w:rPr>${bold ? "<w:b/>" : ""}${hl ? '<w:highlight w:val="yellow"/>' : ""}<w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">${esc(s)}</w:t></w:r>`;
};

const s6 = [["p", "Sanad competes with three types of alternatives: safety features built into phones and watches, international personal safety apps, and Lebanese companies that offer tracking or security services. None of them combines personal, driving, family and elderly safety in one affordable service designed for Lebanon."]];

const s61 = [
  ["p", "International solutions fall into two groups."],
  ["b", "Phone and watch features (Apple, Google, Samsung, Garmin).", "Recent iPhones and Apple Watches detect severe car crashes and falls, call emergency services and notify emergency contacts with the user's location. Google Pixel phones offer car crash detection in selected countries, and Samsung and Garmin offer fall or incident detection on some watches. These features are free, but only work on specific recent devices, and some are not available in every country. They focus on calling emergency services rather than coordinating a response with family."],
  ["b", "Family location apps (Life360).", "The best-known family safety app worldwide, offering location sharing, safe zones and, in paid plans, SOS and crash detection in selected countries. It is designed for Western markets, with pricing and features that vary by country."],
  ["b", "Personal safety apps (UrSafe, bipSOS).", "Apps focused on SOS alerts, location sharing and, in some cases, fall detection. They are useful benchmarks for alert design but have no local presence or adaptation for Lebanon."],
  ["b", "Lone-worker solutions (OK Alone, SafetyLine).", "Business services that monitor employees who work alone through check-ins, panic buttons and inactivity alerts. They target companies only and are relevant to Sanad's business offer from year 3."],
];

const s62 = [
  ["p", "Several Lebanese companies offer services that overlap with parts of Sanad. They are indirect competitors: each covers one need, mainly vehicle tracking or building security, and none offers personal safety alerts for individuals and families."],
  ["b", "Easysoft (Easytrack), NavLeb, MaliaTrack, Maps Vision.", "GPS tracking, fleet management and telematics for vehicles, mainly sold to businesses with fleets."],
  ["b", "Khoury Tech.", "GPS tracking and vehicle security for cars."],
  ["b", "ZOD Security, Polaris.", "Fire alarms, fire detection and security systems for homes and buildings."],
  ["p", "These companies are also potential partners. Their experience with tracking devices, installation and local distribution could support Sanad's hardware and business plans."],
];

const s63intro = "The table compares Sanad with its closest alternatives on the criteria that matter most to users in Lebanon. Competitor information is based on publicly available information and will be checked regularly, as these products change often.";
// columns: Competitor | SOS | Crash / fall detection | Works offline (SMS) | Arabic | Price ; "?" prefix = to verify (highlighted)
const table = [
  ["Sanad", "Yes, with contact escalation", "Phone (Phase 2), then Sanad devices", "Yes, SMS fallback", "Yes", "About USD 4 / month (planned)"],
  ["Apple iPhone and Watch", "Yes", "Yes, on recent models only", "Calls and texts over the mobile network", "Yes", "Free, but needs a recent device"],
  ["Google Pixel", "Yes", "?Selected countries only", "?To verify", "Yes", "Free, but needs a Pixel phone"],
  ["Life360", "Yes (paid plans)", "?Selected countries only", "?To verify", "?To verify", "Free basic plan; paid plans vary by country"],
  ["Lebanese GPS trackers", "No personal SOS", "Vehicle tracking only", "Device SIM", "Yes", "Device plus monthly fee"],
];

const s64 = [
  ["p", "Sanad's advantage does not rely on a single feature, but on the combination of what it offers and how closely it is adapted to Lebanon."],
  ["b", "All in one.", "Personal SOS, driver safety, family safety and elderly care in one app and one subscription, where competitors cover one need each."],
  ["b", "Works on everyday phones.", "Sanad's protection is not limited to the latest high-end devices."],
  ["b", "Built for local conditions.", "SMS fallback when mobile data is unavailable, Arabic and English, and alert flows designed around Lebanese emergency procedures."],
  ["b", "Family response, not just an alert.", "Contacts are alerted in order of priority, confirm when they respond, and everyone knows who is on the way."],
  ["b", "Affordable.", "A low monthly price that fits local purchasing power, with a free trial of every feature."],
  ["b", "Local relationships.", "Partnerships with Lebanese organizations such as insurers, schools, NGOs and emergency services take time to build and are difficult for international apps to replicate."],
  ["b", "A growing ecosystem.", "The Sanad bracelet and car devices, added in later phases, will make the service harder to replace once a family relies on it."],
  ["p", "Large international players could add similar features, but they rarely adapt their products to small markets like Lebanon. Sanad's focus on local needs, local trust and local partnerships is its main protection."],
];

(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const swap = (guide, xml) => {
    const h = findPara(x, guide);
    if (h.length !== 1) die("guidance found " + h.length + " times: " + guide.slice(0, 50));
    x = x.slice(0, h[0][0]) + xml + x.slice(h[0][1]);
    return h[0][0];
  };
  swap("Who else solves this problem and why Sanad wins.", render(s6));
  swap("Apple and Google crash detection, Apple Watch fall detection, Life360, UrSafe, bipSOS, OK Alone, SafetyLine.", render(s61));
  swap("Easytrack, Khoury Tech, NavLeb, MaliaTrack, Maps Vision, ZOD Security, Polaris.", render(s62));
  const at = swap("Compare on the same criteria.", para(s63intro));
  // fill comparison table
  const ts = x.indexOf("<w:tbl>", at), te = x.indexOf("</w:tbl>", ts) + 8;
  let tbl = x.slice(ts, te);
  const rows = tbl.match(/<w:tr[ >][\s\S]*?<\/w:tr>/g);
  if (!rows || rows.length !== 6) die("comparison table has " + (rows ? rows.length : 0) + " rows, expected 6");
  rows.slice(1).forEach((row, i) => {
    const cells = row.match(/<w:tc>[\s\S]*?<\/w:tc>/g);
    if (cells.length !== 6) die("row " + i + " has " + cells.length + " cells");
    let nr = row;
    cells.forEach((c, j) => {
      if (j === 0 && txt(c) === table[i][0]) return; // "Sanad" label already present
      if (txt(c) !== "") die("cell not empty at row " + i + " col " + j);
      nr = nr.replace(c, addRunToCell(c, cellRun(table[i][j], j === 0)));
    });
    tbl = tbl.replace(row, nr);
  });
  x = x.slice(0, ts) + tbl + x.slice(te);
  swap("What makes Sanad different and hard to copy.", render(s64));
  if (!balanced(x)) die("balance check failed");
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
