const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const items = [
  ["Mission", "To make sure no one faces an emergency alone, by giving people a simple and reliable way to alert the people who matter to them and share where they are, the moment they need help."],
  ["Vision", "To become the most trusted personal safety platform in Lebanon, used every day by individuals, families and organizations, and to bring the same protection to other countries in the region."],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const labeled = ([k, v]) => `<w:p><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(k)}: </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const marker = "Mission: what Sanad does every day.";
  const i = x.indexOf(marker);
  if (i < 0 || x.indexOf(marker, i + 1) >= 0) { console.log("guidance line not found exactly once"); process.exit(1); }
  const s = Math.max(x.lastIndexOf("<w:p>", i), x.lastIndexOf("<w:p ", i));
  const e = x.indexOf("</w:p>", i) + 6;
  x = x.slice(0, s) + items.map(labeled).join("") + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
