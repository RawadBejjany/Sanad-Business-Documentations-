const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  let n = 0;
  x = x.replace(/(<w:p\b[^>]*?)\/><\/w:tc(<w:r><w:rPr><w:sz w:val="20"\/><\/w:rPr><w:t xml:space="preserve">[^<]*<\/w:t><\/w:r>)>/g,
    (m, pOpen, run) => { n++; return `${pOpen}>${run}</w:p></w:tc>`; });
  console.log("repaired cells: " + n);
  if (n !== 7) { console.log("unexpected count, not saving"); process.exit(1); }
  const opens = (x.match(/<w:tc>/g) || []).length, closes = (x.match(/<\/w:tc>/g) || []).length;
  console.log("tc open/close:", opens, closes);
  if (opens !== closes) process.exit(1);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
