const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const paras = [
  "Sanad will enter the market through individuals and drivers in Lebanon. This segment needs only the core features of the app (SOS alerts, trusted contacts, location sharing and accident detection) and can be reached directly through social media and personal networks.",
  "The Family Safety module will follow around three months after launch, targeting parents who want to know where their children are and receive alerts when they need help. Elderly people and their caregivers, including families living abroad, will be served in a later phase once check-in and inactivity features have been tested with real users.",
  "From the third year, Sanad will expand into the business market with schools, insurance companies, NGOs, security companies and employers that want to offer safety services to their students, clients or staff.",
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const marker = "The first segment you serve and the segments that follow.";
  const i = x.indexOf(marker);
  if (i < 0 || x.indexOf(marker, i + 1) >= 0) { console.log("guidance line not found exactly once"); process.exit(1); }
  const s = Math.max(x.lastIndexOf("<w:p>", i), x.lastIndexOf("<w:p ", i));
  const e = x.indexOf("</w:p>", i) + 6;
  x = x.slice(0, s) + paras.map(para).join("") + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
