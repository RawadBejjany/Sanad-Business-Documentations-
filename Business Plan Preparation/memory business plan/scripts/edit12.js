const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const paras = [
  "Sanad is a personal safety platform that alerts a user's family and trusted contacts as soon as something goes wrong. An alert can be triggered manually, by holding an SOS button, or automatically, when the phone detects a possible accident or fall. The user then has a short countdown to cancel a false alarm. If they do not respond, Sanad notifies their chosen contacts with their live location and escalates through them in order of priority. When mobile data is unavailable, alerts are sent by SMS.",
  "Sanad brings these capabilities together in one platform built around four modules: Individual SOS, Driver Safety, Family Safety and Elderly Wellbeing. Parents can follow their children's location and set safe and restricted zones, drivers are protected by accident detection, and families living abroad can look after elderly relatives through daily check-ins and inactivity alerts. The platform is designed for Android and iOS, with a web dashboard for families and full support for Arabic and English. In a later phase, a Sanad bracelet and car device will add a physical SOS button and more accurate detection.",
  "Sanad is built to support emergency services, not replace them. Its role is to make sure the right people know, within seconds, that someone needs help and where to find them.",
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const marker = "What Sanad does, in plain words.";
  const i = x.indexOf(marker);
  if (i < 0 || x.indexOf(marker, i + 1) >= 0) { console.log("guidance line not found exactly once"); process.exit(1); }
  const s = Math.max(x.lastIndexOf("<w:p>", i), x.lastIndexOf("<w:p ", i));
  const e = x.indexOf("</w:p>", i) + 6;
  x = x.slice(0, s) + paras.map(para).join("") + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
