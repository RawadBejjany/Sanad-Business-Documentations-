const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const edits = [
  [">In-car integration. <", ">In-car integration (later phase). <"],
  ["Android Auto and Apple CarPlay support, so drivers can raise or cancel an alert from the car screen.", "Android Auto and Apple CarPlay support, so drivers can raise or cancel an alert from the car screen."],
];
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  for (const [o, n] of edits) {
    if (x.split(o).length !== 2) { console.log("not found exactly once: " + o); process.exit(1); }
    x = x.replace(o, n);
  }
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
