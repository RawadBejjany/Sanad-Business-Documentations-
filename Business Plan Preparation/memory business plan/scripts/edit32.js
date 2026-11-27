const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const intro = "Several conditions make the problem more serious in Lebanon than in many other markets:";
const items = [
  ["Road accidents are frequent and rising.", "The Internal Security Forces (ISF) recorded 443 road deaths in 2024. Between January and August 2025 alone, authorities recorded 1,693 accidents, 346 deaths and 2,754 injuries [1]. Because the ISF only counts cases that reach court, it estimates the real annual toll at closer to 950 deaths [2]."],
  ["The population is ageing.", "People aged 65 and over make up around 10% of the population, a share projected to reach 23% by 2050 [3]."],
  ["Many elderly people live alone.", "About 12% of adults aged 65 and over live alone, the highest rate among Arab countries, and older women are almost three times more likely to live alone than older men [4]. Researchers link this to the high emigration of young Lebanese, which leaves many parents in Lebanon while their children live abroad [4]."],
  ["People are connected.", "91.6% of the population used the internet at the start of 2025, with 4.68 million mobile connections [5]. A mobile-based safety service can therefore reach most of the population without new infrastructure."],
];
const outro = "Together, these factors create a large group of people who face real risks every day, families who want to protect them, often from abroad, and a population that is already used to relying on their phones.";
const sources = [
  "Sources:",
  "[1] L'Orient Today, \"Road safety: a deadly summer on Lebanon's roads\", 2025, citing ISF data.",
  "[2] L'Orient Today, reporting on ISF road accident statistics, 2025.",
  "[3] Central Administration for Statistics (2012) and UN population projections, as reported by AARP International, Aging Readiness and Competitiveness Report: Lebanon.",
  "[4] American University of Beirut (AUB), research on living arrangements of older adults in Lebanon.",
  "[5] DataReportal, Digital 2025: Lebanon.",
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const small = (t, first) => `<w:p><w:pPr><w:spacing w:before="${first ? 200 : 0}" w:after="40"/></w:pPr><w:r><w:rPr>${first ? "<w:b/>" : ""}<w:color w:val="6B7774"/><w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = ([k, v]) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const marker = "Road accident figures, elderly people living alone";
  const i = x.indexOf(marker);
  if (i < 0 || x.indexOf(marker, i + 1) >= 0) { console.log("guidance line not found exactly once"); process.exit(1); }
  const s = Math.max(x.lastIndexOf("<w:p>", i), x.lastIndexOf("<w:p ", i));
  const e = x.indexOf("</w:p>", i) + 6;
  x = x.slice(0, s) + para(intro) + items.map(bullet).join("") + para(outro) + sources.map((t, k) => small(t, k === 0)).join("") + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
