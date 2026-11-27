const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, balanced } = require("./lib");
// b: [label, [segments]] ; a segment starting with "[" is a highlighted placeholder
const blocks = [
  ["p", "Sanad plans two connected devices. Hardware is a later phase and will be developed as a separate track once the app has been validated with real users, because it adds manufacturing, certification and support costs."],
  ["h", "Sanad bracelet"],
  ["b", "Purpose.", ["A wearable SOS button for children, elderly people and individuals. The user holds the button to send an alert, without taking out their phone. The bracelet can also detect falls and vibrates to confirm that an alert has been sent."]],
  ["b", "Connection.", ["Two options are being studied: connecting through the user's phone by Bluetooth, which keeps the device cheaper but requires the phone to be nearby, or a built-in SIM, which works on its own but raises the device cost and adds a monthly data plan."]],
  ["b", "Status.", ["Concept stage. Requirements are being defined."]],
  ["b", "Expected cost.", ["[To be confirmed after supplier quotes]"]],
  ["h", "Sanad car device"],
  ["b", "Purpose.", ["A small device that plugs into the car's diagnostic (OBD-II) port or 12V socket. It improves accident detection and records speed and location, which also supports speed alerts for parents of teen drivers."]],
  ["b", "Connection.", ["The same choice applies: Bluetooth through the driver's phone, or a built-in SIM."]],
  ["b", "Status.", ["Concept stage. The data available through the OBD-II port varies between car models, so accident detection will need careful testing across different vehicles."]],
  ["b", "Expected cost.", ["[To be confirmed after supplier quotes]"]],
  ["h", "Development approach"],
  ["p", "Each device will go through the same steps before any production commitment: defining requirements; comparing ready-made devices, manufacturers that customize existing models, and a custom design; building and testing a prototype for battery life, range and alert speed; obtaining certifications, including CE and type approval from the Telecommunications Regulatory Authority (TRA) in Lebanon; running a small pilot; and confirming the unit cost and margin."],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const run = t => t.startsWith("[")
  ? `<w:r><w:rPr><w:highlight w:val="yellow"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`
  : `<w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const sub = t => `<w:p><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="60"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = (k, segs) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r>${segs.map(run).join("")}</w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const hits = findPara(x, "The bracelet and the car plug: purpose, connection (Bluetooth or SIM), status and expected cost.");
  if (hits.length !== 1) { console.log("guidance found " + hits.length + " times"); process.exit(1); }
  const [s, e] = hits[0];
  x = x.slice(0, s) + blocks.map(([t, k, v]) => t === "p" ? para(k) : t === "h" ? sub(k) : bullet(k, v)).join("") + x.slice(e);
  if (!balanced(x)) { console.log("balance check failed"); process.exit(1); }
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
