const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const blocks = [
  ["p", "Several conditions make the problem more serious in Lebanon than in many other markets."],
  ["h", "Road safety"],
  ["b", "A high and rising death toll.", "The Internal Security Forces (ISF) recorded 2,365 accidents, 443 deaths and 2,655 injuries in 2024. Between January and August 2025, authorities recorded 1,693 accidents, 346 deaths and 2,754 injuries, and road deaths in the first seven months of 2025 were more than 30% higher than in the same period of 2024 [1]."],
  ["b", "The real figures are higher.", "The ISF only counts cases that reach court and estimates the real annual toll at closer to 950 deaths [2]. Lebanese Red Cross figures are also consistently higher than official counts [3]."],
  ["b", "Distraction and speed are the main causes.", "In August 2025, 40% of recorded accidents were linked to lack of attention, including phone use while driving, and 33% to speeding [4]."],
  ["b", "Young people are the most affected.", "Road traffic injuries are one of the leading causes of death among young people in Lebanon [5]."],
  ["b", "Every minute counts.", "The Lebanese Red Cross handles around 500 missions per day [6]. Its average daytime response time has been measured at about 12 minutes, above the 8-minute international reference, mainly because of traffic [7]. Alerting family and contacts immediately, with an exact location, helps the right people act faster."],
  ["h", "Personal safety"],
  ["b", "Crime remains high since the economic crisis.", "In 2024, Lebanon recorded 2,782 thefts, 585 car thefts, 153 homicides and 40 kidnappings for ransom [8]. In 2025, burglaries, carjackings, thefts and kidnappings were reported to be rising in Beirut and Tripoli, while the security forces face shortages of staff and resources [9]."],
  ["b", "Women face harassment in public spaces.", "In a 2022 survey in Tripoli, 68% of women said they had experienced or witnessed sexual harassment while using taxis [10]."],
  ["h", "Elderly people"],
  ["b", "The population is ageing.", "People aged 65 and over make up around 10% of the population, a share projected to reach 23% by 2050 [11]."],
  ["b", "Many elderly people live alone.", "About 12% of adults aged 65 and over live alone, the highest rate among Arab countries, and older women are almost three times more likely to live alone than older men. Researchers link this to the high emigration of young Lebanese, which leaves many parents in Lebanon while their children live abroad [12]."],
  ["h", "Connectivity"],
  ["b", "People are connected.", "91.6% of the population used the internet at the start of 2025, with 4.68 million mobile connections [13]. A mobile-based safety service can therefore reach most of the population without new infrastructure."],
  ["p", "Together, these factors create a large group of people who face real risks every day, families who want to protect them, often from abroad, and a population that already relies on their phones."],
];
const sources = [
  "Sources:",
  "[1] L'Orient Today, \"Road safety: a deadly summer on Lebanon's roads\", 2025, citing ISF and YASA data.",
  "[2] L'Orient Today, reporting on ISF road accident statistics, 2025.",
  "[3] AUB Injury Prevention research on road traffic injuries in Lebanon.",
  "[4] LBCI, \"The price of speed and distraction on Lebanon's roads\", 2025.",
  "[5] Think Global Health, \"Injuries: a leading killer of youth in Lebanon\", citing the IHME Global Burden of Disease study.",
  "[6] LBCI, report on Lebanese Red Cross missions, 2024.",
  "[7] Lebanese Red Cross EMS data (2017) and Syndicate of Hospitals in Lebanon.",
  "[8] Information International, crime figures for 2024, as reported in the press.",
  "[9] European Union Agency for Asylum (EUAA), Lebanon Country Focus, November 2025.",
  "[10] UN Women and KAFA, study on sexual harassment in taxis in Tripoli, 2022.",
  "[11] Central Administration for Statistics (2012) and UN projections, via AARP International, Aging Readiness and Competitiveness Report: Lebanon.",
  "[12] American University of Beirut (AUB), research on living arrangements of older adults in Lebanon.",
  "[13] DataReportal, Digital 2025: Lebanon.",
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const sub = t => `<w:p><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="60"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = (k, v) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
const small = (t, first) => `<w:p><w:pPr><w:spacing w:before="${first ? 200 : 0}" w:after="40"/></w:pPr><w:r><w:rPr>${first ? "<w:b/>" : ""}<w:color w:val="6B7774"/><w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const a = x.indexOf("Several conditions make the problem more serious in Lebanon");
  const bTxt = "[5] DataReportal, Digital 2025: Lebanon.";
  const b = x.indexOf(bTxt);
  if (a < 0 || b < 0 || b < a) { console.log("existing 3.2 text not found"); process.exit(1); }
  const s = Math.max(x.lastIndexOf("<w:p>", a), x.lastIndexOf("<w:p ", a));
  const e = x.indexOf("</w:p>", b) + 6;
  const html = blocks.map(([t, k, v]) => t === "p" ? para(k) : t === "h" ? sub(k) : bullet(k, v)).join("") + sources.map((t, i) => small(t, i === 0)).join("");
  x = x.slice(0, s) + html + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
