const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, addRunToCell, balanced } = require("./lib");
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const txt = s => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&apos;/g, "'").trim();
const run = (t, hl) => `<w:r><w:rPr>${hl ? '<w:highlight w:val="yellow"/>' : ""}<w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
const die = m => { console.log(m + " — nothing saved"); process.exit(1); };

const intro = "The market is estimated at three levels, using a reference price of USD 4 per user per month (USD 48 per year). These figures cover Lebanon only and do not include the Lebanese diaspora or the business market, which represent additional potential.";
const rows = {
  "Total market (TAM)": ["All internet users in Lebanon who could use a personal safety app.", "About 5.3 million people, or around USD 256 million per year", false],
  "Serviceable market (SAM)": ["Young adults aged 18 to 35 living in Beirut and Mount Lebanon, Sanad's first target segment.", "About 770,000 people, or around USD 37 million per year", true],
  "Obtainable market (SOM)": ["The share of the serviceable market Sanad aims to reach by the end of year 3.", "20,000 registered users, of whom 6,000 paying, or around USD 288,000 per year", false],
};
const notes = [
  ["h", "How these figures are calculated"],
  ["b", "TAM:", "5.34 million internet users in Lebanon at the start of 2025 [1], multiplied by USD 48 per year."],
  ["b", "SAM:", "around 48% of the population lives in Beirut and Mount Lebanon [2], giving about 2.56 million internet users. An estimated 30% of them are aged 18 to 35, giving about 770,000 people. The age share is an estimate and will be confirmed with official data."],
  ["b", "SOM:", "the year-3 target of 20,000 registered users, about 2.6% of the serviceable market, with 30% converting to a paid plan, as set out in the financial plan (section 12)."],
  ["s", "Sources: [1] DataReportal, Digital 2025: Lebanon. [2] UN-Habitat, Lebanon urban profile."],
];
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const sub = t => `<w:p><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="60"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = (k, v) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
const small = t => `<w:p><w:pPr><w:spacing w:before="120" w:after="40"/></w:pPr><w:r><w:rPr><w:color w:val="6B7774"/><w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;

(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const g = findPara(x, "Total market, the part you can serve, and the part you can realistically win in 3 years. Show your sources.");
  if (g.length !== 1) die("guidance found " + g.length + " times");
  x = x.slice(0, g[0][0]) + para(intro) + x.slice(g[0][1]);
  const ts = x.indexOf("<w:tbl>", g[0][0]), te = x.indexOf("</w:tbl>", ts) + 8;
  let tbl = x.slice(ts, te), filled = 0;
  tbl = tbl.replace(/<w:tr[ >][\s\S]*?<\/w:tr>/g, row => {
    const cells = row.match(/<w:tc>[\s\S]*?<\/w:tc>/g);
    if (!cells || cells.length < 3) return row;
    const r = rows[txt(cells[0])];
    if (!r || txt(cells[1]) || txt(cells[2])) return row;
    filled++;
    return row.replace(cells[1], addRunToCell(cells[1], run(r[0]))).replace(cells[2], addRunToCell(cells[2], run(r[1], r[2])));
  });
  if (filled !== 3) die("filled " + filled + " of 3 rows");
  const notesXml = notes.map(([t, k, v]) => t === "h" ? sub(k) : t === "b" ? bullet(k, v) : small(k)).join("");
  x = x.slice(0, ts) + tbl + notesXml + x.slice(te);
  if (!balanced(x)) die("balance check failed");
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
