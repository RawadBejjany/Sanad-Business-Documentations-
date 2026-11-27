const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, balanced } = require("./lib");
const blocks = [
  ["p", "Sanad is being built Android-first, to focus development effort on one mobile platform, test it with real users and keep early costs under control. Other platforms are added in stages."],
  ["b", "Android app (in development).", "The main app for all users and the first platform available at launch."],
  ["b", "Family web app (in development).", "Built alongside the Android app, so parents and relatives can follow family members and manage zones from a computer."],
  ["b", "Admin dashboard (in development).", "Internal tool used by the Sanad team to keep the platform running and support users."],
  ["b", "Website (before launch).", "Presents Sanad, its plans and pricing, and hosts the privacy policy and terms of use required by the app stores."],
  ["b", "iOS app (later phase).", "Offers the same features as the Android app. Because iOS does not allow apps to place calls automatically, alerts on iPhone are sent by push notification and SMS, with a one-tap call button."],
  ["b", "Android Auto and Apple CarPlay (later phase).", "Let drivers raise or cancel an alert from the car screen."],
  ["b", "Organization dashboard (from year 3).", "Lets schools, insurers, NGOs and employers manage their members' accounts."],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = (k, v) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const hits = findPara(x, "Mobile app (Android and iOS), Android Auto / Apple CarPlay, family web app, admin dashboard, website.");
  if (hits.length !== 1) { console.log("guidance found " + hits.length + " times"); process.exit(1); }
  const [s, e] = hits[0];
  x = x.slice(0, s) + blocks.map(([t, k, v]) => t === "p" ? para(k) : bullet(k, v)).join("") + x.slice(e);
  if (!balanced(x)) { console.log("balance check failed"); process.exit(1); }
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
