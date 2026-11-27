const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, balanced } = require("./lib");
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const die = m => { console.log("ERROR: " + m + " — nothing saved"); process.exit(1); };
const item = t => `<w:p><w:pPr><w:spacing w:after="60"/><w:ind w:left="284" w:hanging="200"/></w:pPr><w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">•</w:t></w:r><w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:tab/><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const swot = {
  "Strengths": [
    "One platform for personal, driver, family and elderly safety",
    "Built for Lebanon: Arabic, SMS fallback, local alert flows",
    "Works on everyday smartphones, not only high-end devices",
    "Affordable price and a free trial of every feature",
    "Core product already in development",
  ],
  "Weaknesses": [
    "No users, revenue or validation data yet",
    "Small team with limited resources",
    "iOS app and hardware only in later phases",
    "Accident detection depends on phone sensors and settings",
    "Brand not yet known",
  ],
  "Opportunities": [
    "Rising road accident toll and growing safety awareness",
    "Ageing population and a large diaspora caring for family at home",
    "No local platform combining all of Sanad's features",
    "Business market: insurers, schools, NGOs, employers",
    "Expansion to other countries in the region",
  ],
  "Threats": [
    "Apple, Google or Life360 adding similar features",
    "Economic instability and low purchasing power",
    "Difficult online payments for users without an international card",
    "Liability and reputation damage if an alert fails",
    "Privacy concerns about location sharing",
  ],
};
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const h = findPara(x, "Strengths and weaknesses are internal. Opportunities and threats are external.");
  if (h.length !== 1) die("SWOT guidance found " + h.length + " times");
  const intro = `<w:p><w:r><w:t xml:space="preserve">${esc("Strengths and weaknesses describe Sanad itself. Opportunities and threats describe its market and environment.")}</w:t></w:r></w:p>`;
  x = x.slice(0, h[0][0]) + intro + x.slice(h[0][1]);
  const ts = x.indexOf("<w:tbl>", h[0][0]), te = x.indexOf("</w:tbl>", ts) + 8;
  let tbl = x.slice(ts, te), filled = 0;
  tbl = tbl.replace(/<w:tc>[\s\S]*?<\/w:tc>/g, cell => {
    const title = Object.keys(swot).find(k => cell.includes(">" + k + "<"));
    if (!title) return cell;
    // drop empty paragraphs (self-closing or without text)
    let c = cell.replace(/<w:p\b[^>]*\/>/g, "").replace(/<w:p[ >](?:(?!<\/w:p>)[\s\S])*?<\/w:p>/g, m => /<w:t[ >]/.test(m) ? m : "");
    filled++;
    return c.replace(/<\/w:tc>$/, swot[title].map(item).join("") + "</w:tc>");
  });
  if (filled !== 4) die("filled " + filled + " of 4 SWOT boxes");
  x = x.slice(0, ts) + tbl + x.slice(te);
  if (!balanced(x)) die("balance check failed");
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
