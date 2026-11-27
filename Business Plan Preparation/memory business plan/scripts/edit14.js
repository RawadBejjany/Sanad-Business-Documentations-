const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const paras = [
  "Sanad follows a subscription model. The basic SOS feature remains free for everyone, so that no user is ever left without a way to ask for help. Premium features such as accident detection, extended location sharing and configurable alerts are offered through paid plans, with a 15-day free trial to let users experience the full service before subscribing.",
  "Revenue will come from three main streams:",
];
const bullets = [
  "Individual and Family subscriptions, starting at an initial price of around USD 4 per month, to be confirmed through pilot testing. The Family plan lets one payer protect several members of the household.",
  "Business subscriptions for schools, insurers, NGOs, security companies and employers, priced per user or per organization, from the third year.",
  "Hardware sales of the Sanad bracelet and car device, sold on their own or bundled with a subscription, once the devices are ready.",
];
const after = "Advertising is not part of the model, as it would conflict with the trust users place in a safety product.";
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = t => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">${"•"}</w:t></w:r><w:r><w:tab/><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const marker = "How Sanad makes money.";
  const i = x.indexOf(marker);
  if (i < 0 || x.indexOf(marker, i + 1) >= 0) { console.log("guidance line not found exactly once"); process.exit(1); }
  const s = Math.max(x.lastIndexOf("<w:p>", i), x.lastIndexOf("<w:p ", i));
  const e = x.indexOf("</w:p>", i) + 6;
  x = x.slice(0, s) + paras.map(para).join("") + bullets.map(bullet).join("") + para(after) + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
