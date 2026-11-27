const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const intro = "Today, most people in Lebanon rely on a phone call to get help in an emergency, which only works if they are able to make it. Sanad gives them a better option for the following reasons:";
const bullets = [
  ["One platform for every situation.", "Personal SOS, accident detection, family safety and elderly care in a single app, instead of several separate products."],
  ["Help even when the user cannot act.", "Accidents and falls are detected automatically, and contacts are alerted if the user does not respond."],
  ["Works on everyday smartphones.", "No need for a high-end phone or smartwatch to be protected."],
  ["Reliable in local conditions.", "Alerts switch to SMS when mobile data is unavailable."],
  ["Built for Lebanon.", "Arabic and English interface, local support and alert flows designed around how emergencies are handled in Lebanon."],
  ["Peace of mind for families.", "Parents and relatives, including those living abroad, know where their loved ones are and are informed within seconds when something happens."],
  ["Affordable.", "A low monthly subscription with a 15-day free trial of every feature."],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = ([k, v]) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const marker = "Why a customer would choose Sanad over doing nothing or using another product.";
  const i = x.indexOf(marker);
  if (i < 0 || x.indexOf(marker, i + 1) >= 0) { console.log("guidance line not found exactly once"); process.exit(1); }
  const s = Math.max(x.lastIndexOf("<w:p>", i), x.lastIndexOf("<w:p ", i));
  const e = x.indexOf("</w:p>", i) + 6;
  x = x.slice(0, s) + para(intro) + bullets.map(bullet).join("") + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
