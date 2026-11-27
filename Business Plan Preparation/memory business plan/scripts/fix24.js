const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const o = "Once the model is proven in Lebanon, Sanad plans to expand to other countries in the region, starting with markets that share the same language and similar needs, through local partnerships with insurers, telecom operators and safety organizations.";
const n = "Sanad will grow in two stages. First, from the third year, it will expand into the business market in Lebanon, offering its platform to schools, insurance companies, NGOs, security companies and employers that want to protect their students, clients or staff. Then, once the model is proven locally, Sanad plans to expand to other countries in the region, starting with markets that share the same language and similar needs, through partnerships with insurers, telecom operators and safety organizations.";
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  const x = await zip.file("word/document.xml").async("string");
  if (x.split(o).length !== 2) { console.log("paragraph not found exactly once"); process.exit(1); }
  zip.file("word/document.xml", x.replace(o, n));
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved");
})();
