const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const intro = "Emergencies rarely happen when a person is calm, safe and holding their phone. The moments when help is needed most are often the moments when asking for it is hardest. The problem looks different for each type of user:";
const items = [
  ["Drivers.", "After a road accident, a driver may be unconscious, injured or trapped. If they are alone in the car, nobody may know what happened until much later, and contacts who try to call receive no answer and have no idea where they are."],
  ["Parents.", "Parents cannot always know whether their children arrived at school, left a safe area or are in a car driven too fast. A child in danger may not be able to make a call or explain where they are."],
  ["Individuals.", "A person walking alone at night, living alone or travelling may face a threat or a health problem. Unlocking a phone, finding a contact and explaining the situation takes time they may not have, and doing it openly can make a dangerous situation worse."],
  ["Elderly people.", "An elderly person who falls at home may stay on the floor for hours before anyone notices, especially when their children live abroad. Many are also less comfortable with smartphones, which makes calling for help even harder."],
  ["Families and emergency contacts.", "Those who receive a call for help often get incomplete information. They do not know exactly where the person is, how serious the situation is, or whether someone else is already on the way."],
];
const outro = "In every case, the gap is the same: there is no simple and reliable way for a person in trouble to alert the right people, with their location, quickly enough, especially when they cannot do it themselves.";
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const bullet = ([k, v]) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const marker = "Describe the problem from the user's point of view.";
  const mEsc = marker.replace(/'/g, "&apos;");
  let i = x.indexOf(marker); if (i < 0) i = x.indexOf(mEsc);
  if (i < 0) { console.log("guidance line not found"); process.exit(1); }
  const s = Math.max(x.lastIndexOf("<w:p>", i), x.lastIndexOf("<w:p ", i));
  const e = x.indexOf("</w:p>", i) + 6;
  x = x.slice(0, s) + para(intro) + items.map(bullet).join("") + para(outro) + x.slice(e);
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
