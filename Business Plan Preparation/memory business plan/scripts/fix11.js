const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  const x = await zip.file("word/document.xml").async("string");
  const o = "are limited to high-end devices, largely depend on an internet connection and are not adapted to local emergency procedures.";
  const n = "are limited to high-end devices and are not adapted to local emergency procedures.";
  if (x.split(o).length !== 2) { console.log("phrase not found exactly once (maybe already edited in Word)"); process.exit(1); }
  zip.file("word/document.xml", x.replace(o, n));
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
