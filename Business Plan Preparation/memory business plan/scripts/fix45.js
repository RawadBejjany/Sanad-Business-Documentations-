const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { balanced } = require("./lib");
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const die = m => { console.log(m + " — nothing saved"); process.exit(1); };
const once = (x, o, n) => { if (x.split(o).length !== 2) die("not found exactly once: " + o.slice(0, 70)); return x.replace(o, n); };
const run = t => t.startsWith("[")
  ? `<w:r><w:rPr><w:highlight w:val="yellow"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`
  : `<w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
const sub = t => `<w:p><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="60"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = (k, segs) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r>${segs.map(run).join("")}</w:p>`;

const newBlock = sub("Sanad car plug (12V socket)") + [
  ["Purpose.", ["A compact device that plugs into the car's 12V socket (cigarette lighter). It uses built-in motion sensors and GPS to detect accidents and record speed and location, and includes a USB port to charge the driver's phone."]],
  ["Advantage.", ["It works in any car, whatever the model or year, and takes seconds to install, with no technical knowledge needed."]],
  ["Connection.", ["Bluetooth through the driver's phone, or a built-in SIM."]],
  ["Status.", ["Concept stage."]],
  ["Expected cost.", ["[To be confirmed after supplier quotes]"]],
].map(([k, v]) => bullet(k, v)).join("");

(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  x = once(x, "Sanad plans two connected devices.", "Sanad plans three connected devices.");
  x = once(x, ">Sanad car device<", ">Sanad car device (OBD-II port)<");
  x = once(x, "A small device that plugs into the car's diagnostic (OBD-II) port or 12V socket. It improves accident detection",
              "A small device that plugs into the car's diagnostic (OBD-II) port. It reads data from the car itself to improve accident detection");
  x = x.replace("It reads data from the car itself to improve accident detection and records speed and location", "It reads data from the car itself to improve accident detection, and records speed and location");
  // insert the new block right before the "Development approach" sub-heading paragraph
  const di = x.indexOf(">Development approach<");
  if (di < 0) die("Development approach heading not found");
  const ps = Math.max(x.lastIndexOf("<w:p>", di), x.lastIndexOf("<w:p ", di));
  x = x.slice(0, ps) + newBlock + x.slice(ps);
  if (!balanced(x)) die("balance check failed");
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
