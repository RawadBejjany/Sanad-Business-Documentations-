const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const o = "Sanad follows a subscription model. The basic SOS feature remains free for everyone, so that no user is ever left without a way to ask for help. Premium features such as accident detection, extended location sharing and configurable alerts are offered through paid plans, with a 15-day free trial to let users experience the full service before subscribing.";
const n = "Sanad follows a subscription model. Every new user gets full access to all features free for the first 15 days, so they can experience the complete service before choosing a paid plan.";
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  const x = await zip.file("word/document.xml").async("string");
  if (x.split(o).length !== 2) { console.log("paragraph not found exactly once"); process.exit(1); }
  zip.file("word/document.xml", x.replace(o, n));
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
