const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, balanced } = require("./lib");
const blocks = [
  ["p", "Sanad addresses two groups of customers: consumers, who subscribe individually or as a family, and organizations, which offer Sanad to the people they are responsible for."],
  ["h", "Consumers (B2C)"],
  ["b", "Individuals (from launch).", "People who walk alone, live alone, work late or travel, and want a quick and discreet way to call for help. Young adults and women are a key group within this segment."],
  ["b", "Drivers (from launch).", "Drivers who want their family to be alerted if they have an accident, especially those who drive alone, at night or on long trips. They start with manual SOS, and accident detection is added in Phase 2."],
  ["b", "Families and parents (around 3 months after launch).", "Parents who want to know where their children are, whether they arrived safely and whether a teen driver is speeding, and who want to be alerted when a child needs help."],
  ["b", "Elderly people and caregivers (Phase 3).", "Older people living alone and the relatives who care for them, including the many Lebanese families living abroad who want to check on parents at home. This group pays for peace of mind and is often able to pay in foreign currency."],
  ["h", "Organizations (B2B, from year 3)"],
  ["b", "Schools.", "Student safety on trips and on the way to and from school, with parents kept informed."],
  ["b", "Insurance companies.", "A safety service offered to car and health insurance clients, which can help reduce claim costs and differentiate their offer."],
  ["b", "NGOs.", "Protection for field staff working in remote or high-risk areas, and for vulnerable people they support."],
  ["b", "Security companies.", "A tool that adds personal safety alerts to the services they already provide to clients."],
  ["b", "Employers.", "Safety for staff who work alone, travel or drive for work, such as delivery drivers, field technicians and sales teams."],
  ["p", "Section 5.2 explains which segment Sanad starts with and why."],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const sub = t => `<w:p><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="60"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = (k, v) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const hits = findPara(x, "B2C: individuals, drivers, families, elderly people and caregivers. B2B: schools, insurers, NGOs, security companies, employers.");
  if (hits.length !== 1) { console.log("guidance found " + hits.length + " times"); process.exit(1); }
  const [s, e] = hits[0];
  x = x.slice(0, s) + blocks.map(([t, k, v]) => t === "p" ? para(k) : t === "h" ? sub(k) : bullet(k, v)).join("") + x.slice(e);
  if (!balanced(x)) { console.log("balance check failed"); process.exit(1); }
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
