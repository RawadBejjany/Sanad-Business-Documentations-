const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, balanced } = require("./lib");
const blocks = [
  ["p", "Every alert in Sanad follows the same path, whatever triggered it. The steps below describe that path."],
  ["n", "1.", "Trigger.", "The alert starts either manually, when the user holds the SOS button for 10 seconds (in the app, and later on the bracelet), or automatically, when the phone or a Sanad device detects a possible accident or fall, or when the user misses a check-in."],
  ["n", "2.", "Confirmation.", "For automatic alerts, a 30-second countdown starts, with sound and vibration. If the user is fine, they tap \"I'm OK\" and nothing is sent. A manual SOS is sent as soon as the button has been held."],
  ["n", "3.", "Alert sent.", "The user's emergency contacts receive the alert with the type of incident, the time, a link to the user's live location and, if the user has filled it in, their medical profile."],
  ["n", "4.", "Escalation.", "Contacts are notified in the order of priority chosen by the user. If the first contact does not confirm within a set time, the next one is alerted, and so on. On Android, the app can also call contacts automatically; on iPhone, it shows a one-tap call button."],
  ["n", "5.", "Response.", "A contact confirms that they are responding, so the user and the other contacts know that someone is on the way. Contacts decide whether to call emergency services (140) based on the situation."],
  ["n", "6.", "Closing.", "The alert is closed by the user or a contact once the situation is resolved. All contacts are informed, and the alert is saved in the user's history."],
  ["h", "When something does not go as planned"],
  ["b", "No mobile data.", "The alert and location are sent by SMS."],
  ["b", "Weak or no GPS signal.", "Sanad sends the last known location, with the time it was recorded and its accuracy."],
  ["b", "No contact responds.", "Sanad keeps notifying contacts and shows the user that the alert has not yet been confirmed, with a button to call 140 directly."],
  ["b", "False alarm.", "The user can cancel at any time, and every contact who received the alert is told it was cancelled."],
  ["b", "Low battery.", "Family members are notified when a member's phone, or later their bracelet, is running low, before it switches off."],
  ["p", "The Sanad team is not part of this process. Alerts go directly from the user to their chosen contacts. The full flow diagrams are included in Appendix A."],
];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const para = t => `<w:p><w:r><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const sub = t => `<w:p><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="60"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const item = (mark, k, v) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="340"/></w:pPr><w:r>${mark === "•" ? "" : "<w:rPr><w:b/><w:color w:val=\"0F4C45\"/></w:rPr>"}<w:t xml:space="preserve">${mark}</w:t></w:r><w:r><w:tab/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r><w:r><w:t xml:space="preserve">${esc(v)}</w:t></w:r></w:p>`;
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  const hits = findPara(x, "Step by step: detection, countdown, cancel, contacts notified, escalation, what happens with no internet or GPS. Add the flow diagram.");
  if (hits.length !== 1) { console.log("guidance found " + hits.length + " times"); process.exit(1); }
  const [s, e] = hits[0];
  const xml = blocks.map(b => b[0] === "p" ? para(b[1]) : b[0] === "h" ? sub(b[1]) : b[0] === "n" ? item(b[1], b[2], b[3]) : item("•", b[1], b[2])).join("");
  x = x.slice(0, s) + xml + x.slice(e);
  if (!balanced(x)) { console.log("balance check failed"); process.exit(1); }
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
