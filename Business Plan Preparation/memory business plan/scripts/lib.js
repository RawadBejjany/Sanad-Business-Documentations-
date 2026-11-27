// find the paragraph whose visible text equals `text`; returns [start, end] in xml
module.exports.findPara = (x, text) => {
  const re = /<w:p[ >][\s\S]*?<\/w:p>/g; let m, hits = [];
  while ((m = re.exec(x))) {
    const t = m[0].replace(/<w:tab\/>/g, "\t").replace(/<[^>]+>/g, "").replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").trim();
    if (t === text) hits.push([m.index, m.index + m[0].length]);
  }
  return hits;
};
// add a run to the first paragraph of a table cell; handles Word's self-closing <w:p .../>
module.exports.addRunToCell = (cell, run) => {
  const m = cell.match(/<w:p\b[^>]*?\/>/);
  const firstClose = cell.indexOf("</w:p>");
  if (m && (firstClose < 0 || m.index < firstClose)) return cell.replace(m[0], m[0].slice(0, -2) + ">" + run + "</w:p>");
  if (firstClose < 0) throw new Error("no paragraph in cell");
  return cell.slice(0, firstClose) + run + cell.slice(firstClose);
};
// check XML well-formedness cheaply: balanced tags for common elements
module.exports.balanced = x => ["w:tc", "w:tr", "w:tbl", "w:p", "w:r"].every(t => {
  const tags = x.match(new RegExp("<" + t + "(?=[\\s>/])[^>]*>", "g")) || [];
  const opens = tags.filter(s => !s.endsWith("/>")).length;
  const closes = (x.match(new RegExp("</" + t + ">", "g")) || []).length;
  return opens === closes;
});
