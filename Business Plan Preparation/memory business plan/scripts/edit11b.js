const fs = require("fs");
const JSZip = require("jszip");
const path = process.argv[2];

const oldStarts = ["When someone has a car accident, falls at home", "In Lebanon the problem is bigger."];
const p1 = "In an emergency, the first minutes matter most. Yet a person involved in a road accident, a fall or a threat to their personal safety is often unable to call for help, because they are injured, in shock or alone. Their family and close contacts usually learn of the incident late, with no clear information on what happened or where.";
const p2 = "These risks are higher in Lebanon. Road accidents are frequent, many elderly people live alone while their children work abroad, and unreliable mobile data and power supply can cut people off at the moment they most need to reach someone. Existing solutions, such as the crash and fall detection built into certain smartphones and smartwatches, are limited to high-end devices, largely depend on an internet connection and are not adapted to local emergency procedures. As a result, most people in Lebanon have no dependable way to raise an alert when they cannot do it themselves.";
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;

(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(path));
  let xml = await zip.file("word/document.xml").async("string");
  const a = xml.indexOf(esc(oldStarts[0]).replace(/'/g, "'"));
  const b = xml.indexOf(oldStarts[1]);
  if (a < 0 || b < 0) { console.log("old paragraphs not found"); process.exit(1); }
  const start = xml.lastIndexOf("<w:p>", a);
  const end = xml.indexOf("</w:p>", b) + 6;
  console.log("replacing:\n" + xml.slice(start, end).replace(/<\/w:p>/g, "\n").replace(/<[^>]+>/g, ""));
  xml = xml.slice(0, start) + para(p1) + para(p2) + xml.slice(end);
  zip.file("word/document.xml", xml);
  fs.writeFileSync(path, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
