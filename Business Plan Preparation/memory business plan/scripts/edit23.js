const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
// each item: [label, [segments]] ; a segment starting with "[" is a placeholder (highlighted)
const items = [
  ["Registration status", ["Sanad is at the pre-incorporation stage and will be registered as a company in Lebanon before its public launch."]],
  ["Legal structure", ["Sanad will be registered as a ", "[limited liability company (SARL) or joint stock company (SAL)]", ". The final choice will be confirmed with a Lebanese lawyer, based on the funding plan and the expected number of shareholders."]],
  ["Ownership", ["Sanad is currently fully owned by its founder, ", "[Founder name]", ". Any future investment will be reflected in a share allocation agreed with investors."]],
  ["Intellectual property", ["The Sanad name and logo will be registered as a trademark with the Lebanese Ministry of Economy and Trade. All software, designs and documentation will belong to the company, including work produced by freelancers or partners."]],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const run = t => t.startsWith("[")
  ? `<w:r><w:rPr><w:highlight w:val="yellow"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`
  : `<w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
const labeled = ([k, segs]) => `<w:p><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(k)}: </w:t></w:r>${segs.map(run).join("")}</w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const marker = "Company type, registration status, founders and ownership split.";
  const i = x.indexOf(marker);
  if (i < 0 || x.indexOf(marker, i + 1) >= 0) { console.log("guidance line not found exactly once"); process.exit(1); }
  const s = Math.max(x.lastIndexOf("<w:p>", i), x.lastIndexOf("<w:p ", i));
  const e = x.indexOf("</w:p>", i) + 6;
  x = x.slice(0, s) + items.map(labeled).join("") + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
