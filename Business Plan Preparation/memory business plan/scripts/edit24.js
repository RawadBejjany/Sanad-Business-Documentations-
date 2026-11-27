const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const items = [
  ["Headquarters", ["Sanad is based in ", "[City]", ", Lebanon, where the team, development and customer support are located."]],
  ["Initial market", ["Sanad will launch in Lebanon only. The country offers a clear need for the product, no local platform that covers all of Sanad's features, and a market small enough to test, learn and improve quickly before scaling. Being local also allows Sanad to adapt the product to Lebanese users, language and emergency procedures, and to build direct partnerships with local organizations."]],
  ["Lebanese diaspora", ["Many Lebanese families living abroad worry about parents and relatives who remain in Lebanon. They are a natural group of paying customers, able to subscribe from abroad to protect their loved ones at home."]],
  ["Future expansion", ["Once the model is proven in Lebanon, Sanad plans to expand to other countries in the region, starting with markets that share the same language and similar needs, through local partnerships with insurers, telecom operators and safety organizations."]],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const run = t => t.startsWith("[")
  ? `<w:r><w:rPr><w:highlight w:val="yellow"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`
  : `<w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
const labeled = ([k, segs]) => `<w:p><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(k)}: </w:t></w:r>${segs.map(run).join("")}</w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const marker = "Where Sanad operates first and why.";
  const i = x.indexOf(marker);
  if (i < 0 || x.indexOf(marker, i + 1) >= 0) { console.log("guidance line not found exactly once"); process.exit(1); }
  const s = Math.max(x.lastIndexOf("<w:p>", i), x.lastIndexOf("<w:p ", i));
  const e = x.indexOf("</w:p>", i) + 6;
  x = x.slice(0, s) + items.map(labeled).join("") + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
