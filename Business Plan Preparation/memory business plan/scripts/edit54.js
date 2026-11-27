const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, balanced } = require("./lib");
const blocks = [
  ["p", "Several trends make this a good time to launch Sanad:"],
  ["b", "A mobile-first population.", "91.6% of people in Lebanon use the internet and 4.02 million, or 68.9% of the population, are active on social media [1]. People already rely on their phones for communication, information and payments, which makes a phone-based safety service a natural fit."],
  ["b", "A diaspora that supports families at home.", "Lebanon received about USD 5.8 billion in remittances in 2024, equal to around 17.7% of its GDP [2]. Lebanese living abroad already spend to support their relatives at home, and Sanad gives them a direct way to look after their safety as well."],
  ["b", "Automatic safety features are becoming mainstream.", "Apple, Google and Samsung now include crash detection, fall detection and emergency SOS in their latest phones and watches. This makes consumers familiar with the idea of automatic alerts, while these features remain limited to high-end devices that most people in Lebanon do not own."],
  ["b", "An ageing population.", "The share of people aged 65 and over is expected to more than double by 2050 (section 3.2), increasing the number of families looking for ways to keep elderly relatives safe."],
  ["b", "Road safety is on the public agenda.", "The rising number of road deaths receives regular coverage in Lebanese media, with growing calls for prevention and better enforcement. This increases public awareness of the risks drivers face every day."],
  ["b", "Organizations are investing in prevention.", "Insurance companies around the world increasingly use driving data and safety services to reduce claims, and employers are paying more attention to the safety of staff who work alone or on the road. Both trends support Sanad's business offer from year 3."],
  ["s", "Sources: [1] DataReportal, Digital 2025: Lebanon. [2] World Bank estimates, as reported by L'Orient Today, 2025."],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = (k, v) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
const small = t => `<w:p><w:pPr><w:spacing w:before="120" w:after="40"/></w:pPr><w:r><w:rPr><w:color w:val="6B7774"/><w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const hits = findPara(x, "Trends that help Sanad: smartphone use, safety awareness, families abroad, insurance interest.");
  if (hits.length !== 1) { console.log("guidance found " + hits.length + " times"); process.exit(1); }
  const [s, e] = hits[0];
  x = x.slice(0, s) + blocks.map(([t, k, v]) => t === "p" ? para(k) : t === "s" ? small(k) : bullet(k, v)).join("") + x.slice(e);
  if (!balanced(x)) { console.log("balance check failed"); process.exit(1); }
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
