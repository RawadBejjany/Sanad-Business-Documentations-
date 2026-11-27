const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { balanced } = require("./lib");
const o = "This segment needs only the core features of the app (SOS alerts, trusted contacts, location sharing and accident detection) and can be reached directly through social media and personal networks.";
const n = "This segment needs only the core features of the app (SOS alerts, trusted contacts and location sharing) and can be reached directly through social media and personal networks. Drivers will start with manual SOS, and automatic accident detection will be added in Phase 2.";
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  if (x.split(o).length !== 2) { console.log("sentence not found exactly once (maybe split by Word or already changed)"); process.exit(1); }
  x = x.replace(o, n);
  if (!balanced(x)) { console.log("balance check failed"); process.exit(1); }
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
