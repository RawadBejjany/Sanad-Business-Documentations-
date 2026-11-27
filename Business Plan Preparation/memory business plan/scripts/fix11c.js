const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const edits = [
  ["Road accidents are frequent, many elderly people live alone while their children work abroad, and unreliable mobile data and power supply can cut people off at the moment they most need to reach someone.",
   "Road accidents are frequent, and many elderly people live alone while their children work abroad."],
  ["are limited to high-end devices and are not adapted to local emergency procedures.",
   "are limited to high-end devices and are not adapted to local emergency procedures. Local providers each address a single need, such as vehicle tracking or home security, and no solution available in Lebanon combines emergency alerts, accident detection, family safety and elderly care in one platform."],
];
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  for (const [o, n] of edits) {
    if (x.split(o).length !== 2) { console.log("not found exactly once: " + o.slice(0, 60)); process.exit(1); }
    x = x.replace(o, n);
  }
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
