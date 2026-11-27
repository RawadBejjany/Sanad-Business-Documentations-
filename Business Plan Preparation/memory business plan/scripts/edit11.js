const fs = require("fs");
const JSZip = require("jszip");
const path = process.argv[2];

const p1 = "When someone has a car accident, falls at home, or feels unsafe on the street, they often can't pick up the phone and call for help. They may be hurt, scared or alone. Their family usually finds out late and doesn't know where they are.";
const p2 = "In Lebanon the problem is bigger. Road accidents are common, many elderly people live alone while their children work abroad, and mobile data and electricity are not always available. The safety features that exist today, like crash detection on some phones and smartwatches, only work on certain expensive devices, often need internet, and were not made for Lebanon.";
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;

(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(path));
  let xml = await zip.file("word/document.xml").async("string");
  const marker = "In two or three sentences: what happens to people in Lebanon";
  const idx = xml.indexOf(marker);
  if (idx < 0) { console.log("guidance line not found (maybe already replaced)"); process.exit(1); }
  const start = xml.lastIndexOf("<w:p>", idx) >= 0 && xml.lastIndexOf("<w:p>", idx) > xml.lastIndexOf("<w:p ", idx) ? xml.lastIndexOf("<w:p>", idx) : xml.lastIndexOf("<w:p ", idx);
  const end = xml.indexOf("</w:p>", idx) + "</w:p>".length;
  console.log("replacing:", xml.slice(start, end).replace(/<[^>]+>/g, ""));
  xml = xml.slice(0, start) + para(p1) + para(p2) + xml.slice(end);
  zip.file("word/document.xml", xml);
  const buf = await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" });
  fs.writeFileSync(path, buf);
  console.log("saved");
})();
