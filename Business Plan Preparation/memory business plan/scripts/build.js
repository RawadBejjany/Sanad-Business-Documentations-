const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell,
  WidthType, ShadingType, BorderStyle, TableOfContents, Header, Footer, PageNumber, PageBreak, LevelFormat,
} = require("docx");

const OUT = process.argv[2];
const TEAL = "0F4C45";
const GREY = "6B7774";
const LIGHT = "E6EFED";
const FONT = "Calibri";
const PAGE_W = 11906, MARGIN = 1300, CONTENT_W = PAGE_W - 2 * MARGIN; // A4

// ---------- content ----------
// t: table spec {cols:[...], rows:n, widths?:[...]} ; rows can be array of first-column labels
const S = [
  { h: "Executive Summary", g: "Write this section last. One to two pages that let an investor understand Sanad without reading the rest.", subs: [
    { h: "The Problem", g: "In two or three sentences: what happens to people in Lebanon during an accident, fall or emergency today." },
    { h: "The Solution", g: "What Sanad does, in plain words." },
    { h: "Target Customers", g: "The first segment you serve and the segments that follow." },
    { h: "Business Model", g: "How Sanad makes money." },
    { h: "Current Status and Traction", g: "What is already built, pilot users, partners, sign-ups." },
    { h: "Funding Request", g: "How much you are asking for and what it will achieve." },
  ]},
  { h: "Company Overview", g: "Who Sanad is as a company.", subs: [
    { h: "Mission and Vision", g: "Mission: what Sanad does every day. Vision: where Sanad wants to be in 5–10 years." },
    { h: "Value Proposition", g: "Why a customer would choose Sanad over doing nothing or using another product." },
    { h: "Legal Structure and Ownership", g: "Company type, registration status, founders and ownership split." },
    { h: "Location and Market Focus", g: "Where Sanad operates first and why." },
  ]},
  { h: "Problem and Opportunity", g: "Show that the problem is real, painful and common.", subs: [
    { h: "Problem Statement", g: "Describe the problem from the user's point of view." },
    { h: "The Lebanese Context", g: "Road accident figures, elderly people living alone, families abroad, unreliable mobile data, power cuts." },
    { h: "Customer Validation Evidence", g: "Results of interviews, surveys and the landing page: how many people, what they said, what they would pay.", t: { cols: ["Method", "Number of people", "Key finding"], rows: ["Interviews", "Survey", "Landing page / waitlist"] } },
  ]},
  { h: "Product and Solution", g: "Explain what Sanad is and how it works.", subs: [
    { h: "Product Overview", g: "A short description of the platform as a whole." },
    { h: "Users and Roles", g: "Drivers, parents, kids, individuals, elderly people, emergency contacts and admins: what each one does in Sanad.", t: { cols: ["User", "What they do in Sanad"], rows: ["Drivers", "Parents", "Kids / teens", "Individuals", "Elderly people", "Emergency contacts", "Admins / operators"], widths: [0.3, 0.7] } },
    { h: "Modules and Features", g: "Individual SOS, Driver Safety, Family Safety, Elderly Wellbeing, and the features common to all users.", t: { cols: ["Module", "Main features", "Release"], rows: ["Individual SOS", "Driver Safety", "Family Safety", "Elderly Wellbeing", "Common features"] } },
    { h: "Platforms", g: "Mobile app (Android and iOS), Android Auto / Apple CarPlay, family web app, admin dashboard, website." },
    { h: "Hardware", g: "The bracelet and the car plug: purpose, connection (Bluetooth or SIM), status and expected cost." },
    { h: "How an Alert Works", g: "Step by step: detection, countdown, cancel, contacts notified, escalation, what happens with no internet or GPS. Add the flow diagram." },
    { h: "Technical Limits", g: "What the product cannot do yet and how you handle it (iOS automatic calls, calling 140, Android Auto rules, battery)." },
    { h: "Product Roadmap", g: "What is done, what comes next and what comes later.", t: { cols: ["Phase", "Features", "Status / target date"], rows: ["Phase 1 – MVP", "Phase 2", "Phase 3"] } },
  ]},
  { h: "Market Analysis", g: "Who the customers are and how big the opportunity is.", subs: [
    { h: "Customer Segments", g: "B2C: individuals, drivers, families, elderly people and caregivers. B2B: schools, insurers, NGOs, security companies, employers." },
    { h: "First Target Segment", g: "The one segment you start with, and why." },
    { h: "Market Size", g: "Total market, the part you can serve, and the part you can realistically win in 3 years. Show your sources.", t: { cols: ["Level", "Definition", "Number of people / value"], rows: ["Total market (TAM)", "Serviceable market (SAM)", "Obtainable market (SOM)"] } },
    { h: "Market Trends", g: "Trends that help Sanad: smartphone use, safety awareness, families abroad, insurance interest." },
  ]},
  { h: "Competitive Analysis", g: "Who else solves this problem and why Sanad wins.", subs: [
    { h: "International Competitors", g: "Apple and Google crash detection, Apple Watch fall detection, Life360, UrSafe, bipSOS, OK Alone, SafetyLine." },
    { h: "Lebanese Indirect Competitors", g: "Easytrack, Khoury Tech, NavLeb, MaliaTrack, Maps Vision, ZOD Security, Polaris." },
    { h: "Comparison Table", g: "Compare on the same criteria.", t: { cols: ["Competitor", "SOS", "Crash / fall detection", "Works offline (SMS)", "Arabic", "Price"], rows: ["Sanad", "", "", "", ""], widths: [0.24, 0.12, 0.18, 0.18, 0.12, 0.16] } },
    { h: "Competitive Advantage", g: "What makes Sanad different and hard to copy." },
  ]},
  { h: "Business Model and Pricing", g: "How Sanad earns money and whether each customer is profitable.", subs: [
    { h: "Revenue Streams", g: "Subscriptions, hardware sales, B2B contracts, partnerships." },
    { h: "Pricing Plans", g: "What each plan includes and costs. State whether prices are per person, family or device.", t: { cols: ["Plan", "Includes", "Monthly price", "Yearly price"], rows: ["Free / Basic", "Individual Premium", "Family", "Business"] } },
    { h: "Free Trial and Conversion", g: "Trial length, what is included, and the expected share of users who pay." },
    { h: "Unit Economics", g: "Per paying customer: revenue, direct costs (SMS, cloud, store fees), acquisition cost, lifetime value.", t: { cols: ["Measure", "Value", "How it is calculated"], rows: ["Average revenue per user (monthly)", "Direct cost per user (monthly)", "Customer acquisition cost (CAC)", "Customer lifetime value (LTV)", "LTV / CAC"] } },
  ]},
  { h: "Marketing and Sales Strategy", g: "How Sanad finds and wins customers.", subs: [
    { h: "Brand", g: "Name, logo, tone of voice, languages." },
    { h: "Marketing Channels", g: "Instagram, TikTok, LinkedIn, Facebook, website, influencers, awareness campaigns." },
    { h: "Launch Plan and First 100 Users", g: "How you get the first pilot users and the first 100 customers." },
    { h: "Partnerships", g: "Red Cross, insurers, schools, NGOs, telecom and SMS providers." },
    { h: "B2B Sales Approach", g: "How and when you sell to organizations." },
  ]},
  { h: "Operations", g: "How Sanad runs day to day.", subs: [
    { h: "Alert Handling and Response", g: "Who watches alerts (family only, or Sanad staff), hours covered, and what happens when nobody responds." },
    { h: "Customer Support", g: "Support channels, response times, languages." },
    { h: "Suppliers and Service Providers", g: "Cloud, SMS and voice, maps, hardware manufacturers." },
    { h: "Technology and Security", g: "Architecture summary, data security, backups, monitoring." },
  ]},
  { h: "Team", g: "Investors invest in people. Show why this team can deliver.", subs: [
    { h: "Founder", g: "Background, skills and role." },
    { h: "Key Roles and Hiring Plan", g: "Roles needed now and later.", t: { cols: ["Role", "Responsibilities", "Full / part-time", "When"], rows: ["Software engineer", "UI/UX designer", "QA tester", "Business development", "Hardware specialist"] } },
    { h: "Advisors and Partners", g: "Legal, technical, business or medical advisors." },
  ]},
  { h: "Legal, Privacy and Compliance", g: "Show that Sanad handles sensitive data and safety responsibly.", subs: [
    { h: "Company Registration and Intellectual Property", g: "Registration, Sanad trademark, domain, ownership of code." },
    { h: "Data Protection", g: "Compliance with Lebanese Law 81/2018, where data is hosted, retention and deletion." },
    { h: "Consent and Minors", g: "Consent before tracking, parental consent for kids." },
    { h: "Liability and Insurance", g: "What Sanad does not guarantee, disclaimers, product liability insurance." },
    { h: "Emergency Services Partnership", g: "Status of the agreement with the Lebanese Red Cross (140)." },
    { h: "Hardware Certification", g: "CE, TRA type approval in Lebanon, import and customs." },
  ]},
  { h: "Financial Plan", g: "The numbers behind the plan. Keep the detailed model in a separate spreadsheet and summarize it here.", subs: [
    { h: "Key Assumptions", g: "Price, paying share of users, growth rate, churn, costs per user." },
    { h: "Startup Costs", g: "One-time costs before and at launch.", t: { cols: ["Item", "Cost (USD)", "Notes"], rows: ["Company registration and legal", "App design and development", "Hardware prototypes", "Hardware certification", "Branding and website", "Launch marketing", "Equipment", "Total"] } },
    { h: "Monthly Operating Costs", g: "Recurring costs each month.", t: { cols: ["Item", "Cost per month (USD)", "Notes"], rows: ["Cloud hosting and maps", "SMS and voice", "Device SIM plans", "Salaries", "Marketing", "Software subscriptions", "App stores", "Customer support", "Total"] } },
    { h: "Revenue Forecast (3 Years)", g: "Separate registered users from paying users.", t: { cols: ["Year", "Registered users", "Paying users", "Monthly revenue (USD)", "Yearly revenue (USD)"], rows: ["Year 1", "Year 2", "Year 3"] } },
    { h: "Profit and Loss Summary", g: "Revenue, costs and profit or loss per year.", t: { cols: ["", "Year 1", "Year 2", "Year 3"], rows: ["Revenue", "Direct costs", "Operating costs", "Profit / loss"] } },
    { h: "Cash Flow and Runway", g: "How many months the current money lasts." },
    { h: "Break-even Analysis", g: "How many paying users are needed to cover monthly costs, and when you expect to reach it." },
  ]},
  { h: "Funding Request", g: "What you are asking from investors and what they get.", subs: [
    { h: "Amount Needed", g: "Total amount and the period it covers." },
    { h: "Use of Funds", g: "Where the money goes.", t: { cols: ["Use", "Amount (USD)", "% of total"], rows: ["Product development", "Hardware", "Marketing and sales", "Team", "Legal and compliance", "Reserve", "Total"] } },
    { h: "Funding Sources", g: "Own money, grants, incubators, angel investors, NGO or donor funding." },
    { h: "Investor Offer and Exit", g: "Equity offered, valuation, and how investors could get a return later." },
  ]},
  { h: "Launch Roadmap and Milestones", g: "The timeline from today to launch and growth.", t: { cols: ["Milestone", "Target date", "Success criteria", "Status"], rows: ["Customer interviews done", "Landing page live", "MVP complete", "Closed pilot", "Public launch", "First 100 paying users", "Hardware prototype", "B2B launch"] } },
  { h: "Key Performance Indicators", g: "The numbers you will track to know if Sanad is working.", t: { cols: ["KPI", "Target", "How measured"], rows: ["Alert delivery success rate", "Time to deliver an alert", "False alarm rate", "Active users", "Retention after 30 days", "Free-to-paid conversion", "Monthly recurring revenue", "Customer acquisition cost"] } },
  { h: "Risks and Mitigation", g: "The main risks and what you will do about them.", t: { cols: ["Risk", "Likelihood", "Impact", "Mitigation"], rows: ["Alert fails to reach contacts", "False alarms", "Data breach", "Low willingness to pay", "Hardware delays or cost", "Running out of cash", "No agreement with emergency services"], widths: [0.32, 0.14, 0.14, 0.40] } },
  { h: "SWOT Analysis", g: "Strengths and weaknesses are internal. Opportunities and threats are external.", swot: true },
  { h: "Open Decisions", g: "Decisions still to be made, with the date you will decide.", t: { cols: ["Decision", "Options", "Decide by"], rows: ["First target segment", "Bracelet / car plug connection", "Pricing unit", "Data hosting location", "Who handles alerts"] } },
  { h: "Appendices", g: "Supporting material.", subs: [
    { h: "Appendix A – User Flow Diagrams", g: "Accident flow, SOS flow, family flow (from sanad_flows.drawio)." },
    { h: "Appendix B – Supporting Documents", g: "List of related documents: PRD, architecture, privacy policy, terms, financial model, pitch deck, partnership agreements." },
    { h: "Appendix C – Glossary", g: "Definitions of terms used in this plan (SOS, MVP, CAC, LTV, MRR, OBD-II)." },
  ]},
];

// ---------- helpers ----------
const border = { style: BorderStyle.SINGLE, size: 4, color: "BFCBC8" };
const borders = { top: border, bottom: border, left: border, right: border };

function guide(text) {
  return new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text, italics: true, color: GREY, size: 20 })] });
}
function blank() { return new Paragraph({ children: [] }); }

function cell(text, w, header, opts = {}) {
  return new TableCell({
    borders, width: { size: w, type: WidthType.DXA },
    shading: header ? { fill: LIGHT, type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ children: [new TextRun({ text: text || "", bold: header || opts.bold, size: 20, color: header ? TEAL : undefined })] })],
  });
}

function table(spec) {
  const n = spec.cols.length;
  const ratios = spec.widths || (n === 2 ? [0.35, 0.65] : n === 3 ? [0.38, 0.27, 0.35] : Array(n).fill(1 / n));
  let widths = ratios.map(r => Math.floor(r * CONTENT_W));
  widths[n - 1] = CONTENT_W - widths.slice(0, n - 1).reduce((a, b) => a + b, 0);
  const rows = [new TableRow({ tableHeader: true, children: spec.cols.map((c, i) => cell(c, widths[i], true)) })];
  const labels = Array.isArray(spec.rows) ? spec.rows : Array(spec.rows).fill("");
  labels.forEach(l => rows.push(new TableRow({ children: spec.cols.map((_, i) => cell(i === 0 ? l : "", widths[i], false, { bold: l === "Total" || l === "Sanad" })) })));
  return [new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: widths, rows }), blank()];
}

function swot() {
  const half = CONTENT_W / 2;
  const box = (title) => new TableCell({
    borders, width: { size: half, type: WidthType.DXA },
    margins: { top: 120, bottom: 120, left: 140, right: 140 },
    children: [
      new Paragraph({ shading: { fill: LIGHT, type: ShadingType.CLEAR, color: "auto" }, children: [new TextRun({ text: title, bold: true, color: TEAL, size: 22 })] }),
      blank(), blank(), blank(), blank(),
    ],
  });
  return [new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [half, half],
    rows: [new TableRow({ children: [box("Strengths"), box("Weaknesses")] }), new TableRow({ children: [box("Opportunities"), box("Threats")] })],
  }), blank()];
}

// ---------- body ----------
const body = [];
S.forEach((sec, i) => {
  body.push(new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun(`${i + 1}. ${sec.h}`)] }));
  body.push(guide(sec.g));
  if (sec.t) body.push(...table(sec.t));
  if (sec.swot) body.push(...swot());
  (sec.subs || []).forEach((sub, j) => {
    body.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(`${i + 1}.${j + 1} ${sub.h}`)] }));
    body.push(guide(sub.g));
    if (sub.t) body.push(...table(sub.t));
    else body.push(blank());
  });
});

// ---------- cover ----------
const metaW = [Math.floor(CONTENT_W * 0.3), CONTENT_W - Math.floor(CONTENT_W * 0.3)];
const metaRow = (k, v) => new TableRow({ children: [cell(k, metaW[0], true), cell(v, metaW[1], false)] });
const cover = [
  new Paragraph({ spacing: { before: 2600 }, children: [new TextRun({ text: "SANAD", bold: true, size: 72, color: TEAL, characterSpacing: 60 })] }),
  new Paragraph({ spacing: { after: 120 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: TEAL, space: 8 } }, children: [new TextRun({ text: "Business Plan", size: 44, color: "1F2A28" })] }),
  new Paragraph({ spacing: { before: 200, after: 1600 }, children: [new TextRun({ text: "Personal safety and emergency alert platform for Lebanon", size: 24, color: GREY })] }),
  new Table({ width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: metaW, rows: [
    metaRow("Version", "1.1"),
    metaRow("Date", "27 November 2026"),
    metaRow("Prepared by", ""),
    metaRow("Status", "Working draft"),
  ]}),
  new Paragraph({ spacing: { before: 1600 }, children: [new TextRun({ text: "Confidential. This document contains proprietary information about Sanad and is intended only for the people it was shared with.", size: 18, color: GREY, italics: true })] }),
];

const toc = [
  new Paragraph({ pageBreakBefore: true, spacing: { after: 240 }, children: [new TextRun({ text: "Table of Contents", bold: true, size: 36, color: TEAL, font: FONT })] }),
  new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-1" }),
];

const doc = new Document({
  creator: "Sanad",
  title: "Sanad Business Plan V1.1",

  styles: {
    default: { document: { run: { font: FONT, size: 22 }, paragraph: { spacing: { after: 120, line: 276 } } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 34, bold: true, color: TEAL },
        paragraph: { spacing: { before: 0, after: 120 }, keepNext: true, outlineLevel: 0,
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "BFCBC8", space: 6 } } } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 26, bold: true, color: "1F2A28" },
        paragraph: { spacing: { before: 280, after: 80 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  sections: [{
    properties: { page: { size: { width: PAGE_W, height: 16838 }, margin: { top: 1300, bottom: 1300, left: MARGIN, right: MARGIN } }, titlePage: true },
    headers: {
      default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "Sanad Business Plan V1.1  ·  Confidential", size: 16, color: GREY })] })] }),
      first: new Header({ children: [new Paragraph({ children: [] })] }),
    },
    footers: {
      default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: GREY })] })] }),
      first: new Footer({ children: [new Paragraph({ children: [] })] }),
    },
    children: [...cover, ...toc, ...body],
  }],
});

Packer.toBuffer(doc).then(b => { fs.writeFileSync(OUT, b); console.log("written", OUT); });
