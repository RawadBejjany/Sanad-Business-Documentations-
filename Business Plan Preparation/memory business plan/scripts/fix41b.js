const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const o = "The first version of the platform is already working, including user accounts, family groups, emergency contacts, live location, safe zones, SOS alerts with escalation, SMS alerts, the web dashboard and the Android app.";
const n = "Sanad is currently in development. Core features, including user accounts, family groups, emergency contacts, live location, safe zones, SOS alerts with escalation and SMS alerts, are being built and tested on Android together with the web dashboard. None of these features is final yet; they will be refined through testing and a closed pilot before the public launch.";
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  const x = await zip.file("word/document.xml").async("string");
  if (x.split(o).length !== 2) { console.log("sentence not found exactly once"); process.exit(1); }
  zip.file("word/document.xml", x.replace(o, n));
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
