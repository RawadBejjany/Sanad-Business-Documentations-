const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { balanced } = require("./lib");
const edits = [
  ["People already rely on their phones for communication, information and payments,", "People already rely on their phones for communication and information,"],
  ["limited to high-end devices that most people in Lebanon do not own.", "limited to recent high-end devices that many people in Lebanon do not own."],
];
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  for (const [o, n] of edits) {
    if (x.split(o).length !== 2) { console.log("not found exactly once: " + o); process.exit(1); }
    x = x.replace(o, n);
  }
  if (!balanced(x)) { console.log("balance check failed"); process.exit(1); }
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
