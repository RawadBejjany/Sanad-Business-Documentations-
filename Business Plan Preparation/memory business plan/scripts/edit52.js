const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, balanced } = require("./lib");
const blocks = [
  ["p", "Sanad will start with individuals and drivers in Lebanon, focusing first on young adults aged 18 to 35 living in Beirut and Mount Lebanon who own a smartphone and use social media every day."],
  ["h", "Why this segment first"],
  ["b", "It needs only the core product.", "SOS alerts, trusted contacts and location sharing are enough to serve this segment, so Sanad can launch sooner and with a lower development cost."],
  ["b", "The need is strong.", "Road accidents, crime and harassment in public spaces, described in section 3.2, affect this group directly. Many drive daily, go out at night or live away from their families."],
  ["b", "It is easy to reach.", "This group is active on Instagram and TikTok and responds to word of mouth, which keeps the cost of acquiring each customer low."],
  ["b", "It brings the next segments.", "Every individual user adds family members as emergency contacts. These contacts discover Sanad through real alerts and become natural candidates for the Family plan when it launches."],
  ["b", "It gives fast feedback.", "Young users try new apps quickly and give direct feedback, which helps Sanad improve the product before adding new modules."],
  ["h", "What Sanad must prove with this segment"],
  ["b", "Real demand.", "Through 20 to 30 interviews and a landing page before launch, then through actual sign-ups."],
  ["b", "Willingness to pay.", "The share of users who subscribe after the 15-day free trial, at the planned price."],
  ["b", "Reliability.", "That alerts reach contacts quickly and consistently, with a low rate of false alarms."],
  ["b", "Retention.", "That users keep the app installed and active after the first month."],
  ["p", "Once these points are confirmed, Sanad will extend its offer to families, then to elderly people and their caregivers."],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const sub = t => `<w:p><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="60"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = (k, v) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const hits = findPara(x, "The one segment you start with, and why.");
  if (hits.length !== 1) { console.log("guidance found " + hits.length + " times"); process.exit(1); }
  const [s, e] = hits[0];
  x = x.slice(0, s) + blocks.map(([t, k, v]) => t === "p" ? para(k) : t === "h" ? sub(k) : bullet(k, v)).join("") + x.slice(e);
  if (!balanced(x)) { console.log("balance check failed"); process.exit(1); }
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
