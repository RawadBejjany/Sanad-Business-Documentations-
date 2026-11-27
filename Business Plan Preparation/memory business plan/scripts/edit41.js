const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const blocks = [
  ["p", "Sanad is a connected safety platform made of several parts that work together around one central alert system. Whatever the source of an alert (a button pressed by the user, a sensor detecting an accident or a missed check-in), it follows the same path: it is confirmed, sent to the right contacts with the user's location, tracked until someone responds, and recorded for later review."],
  ["p", "The platform includes the following components:"],
  ["b", "Mobile app (Android and iOS).", "The main product, used by every type of user. It holds the SOS button, emergency contacts, location sharing, accident and fall detection, family groups and alert history."],
  ["b", "Alert engine.", "The back-end system that receives every alert, manages the countdown and escalation, and delivers notifications by push and SMS, switching to SMS when mobile data is unavailable."],
  ["b", "Family web app.", "A web dashboard that lets parents and relatives follow their family members on a map, manage safe and restricted zones and review alerts from a computer."],
  ["b", "Admin dashboard.", "An internal tool for the Sanad team to manage users, devices and incidents, monitor alert delivery and provide customer support."],
  ["b", "In-car integration.", "Android Auto and Apple CarPlay support, so drivers can raise or cancel an alert from the car screen."],
  ["b", "Connected devices (later phase).", "A Sanad bracelet with a physical SOS button and fall detection, and a car device that improves accident detection."],
  ["b", "Website.", "The public site presenting Sanad, its plans and pricing, and its privacy policy."],
  ["p", "The first version of the platform is already working, including user accounts, family groups, emergency contacts, live location, safe zones, SOS alerts with escalation, SMS alerts, the web dashboard and the Android app."],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = (k, v) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const hits = require("./lib").findPara(x, "A short description of the platform as a whole.");
  if (hits.length !== 1) { console.log("guidance paragraph found " + hits.length + " times"); process.exit(1); }
  const [s, e] = hits[0];
  x = x.slice(0, s) + blocks.map(([t, k, v]) => t === "p" ? para(k) : bullet(k, v)).join("") + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
