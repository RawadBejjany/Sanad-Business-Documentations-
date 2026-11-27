const fs = require("fs"), JSZip = require("jszip"), p = process.argv[2];
const { findPara, addRunToCell, balanced } = require("./lib");
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const die = m => { console.log("ERROR: " + m + " — nothing saved"); process.exit(1); };
const HL = '<w:highlight w:val="yellow"/>';

// text -> runs; [placeholders] are highlighted
const runs = (t, rpr = "") => t.split(/(\[[^\]]+\])/).filter(Boolean).map(s =>
  `<w:r>${(rpr || s.startsWith("[")) ? `<w:rPr>${rpr}${s.startsWith("[") ? HL : ""}</w:rPr>` : ""}<w:t xml:space="preserve">${esc(s)}</w:t></w:r>`).join("");
const P = t => `<w:p>${runs(t)}</w:p>`;
const H = t => `<w:p><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="60"/></w:pPr><w:r><w:rPr><w:b/><w:color w:val="0F4C45"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const B = (k, v) => `<w:p><w:pPr><w:ind w:left="567" w:hanging="283"/></w:pPr><w:r><w:t xml:space="preserve">•</w:t></w:r><w:r><w:tab/></w:r>${k ? `<w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">${esc(k)} </w:t></w:r>` : ""}${runs(v)}</w:p>`;
const S = t => `<w:p><w:pPr><w:spacing w:before="120" w:after="40"/></w:pPr><w:r><w:rPr><w:color w:val="6B7774"/><w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p>`;
const render = bl => bl.map(b => b[0] === "p" ? P(b[1]) : b[0] === "h" ? H(b[1]) : b[0] === "s" ? S(b[1]) : B(b[1], b[2])).join("");

// table helpers
const setCell = (cell, text, bold) => {
  let c = cell.replace(/<w:r[ >][\s\S]*?<\/w:r>/g, "").replace(/<w:r\/>/g, "");
  return addRunToCell(c, runs(text, (bold ? "<w:b/>" : "") + '<w:sz w:val="20"/>'));
};
function fillTable(x, from, data) {
  const ts = x.indexOf("<w:tbl>", from); if (ts < 0) die("no table after " + from);
  const te = x.indexOf("</w:tbl>", ts) + 8;
  let tbl = x.slice(ts, te);
  let rows = tbl.match(/<w:tr[ >][\s\S]*?<\/w:tr>/g);
  const header = rows[0];
  let body = rows.slice(1);
  while (body.length < data.length) body.push(body[body.length - 1].replace(/ w14:paraId="[^"]*"/g, "").replace(/ w14:textId="[^"]*"/g, ""));
  const out = body.slice(0, Math.max(data.length, 0)).map((row, i) => {
    const cells = row.match(/<w:tc>[\s\S]*?<\/w:tc>/g);
    if (cells.length !== data[i].length) die(`table row ${i}: ${cells.length} cells vs ${data[i].length} values (${data[i][0]})`);
    let nr = row;
    cells.forEach((c, j) => { nr = nr.replace(c, setCell(c, data[i][j], j === 0)); });
    return nr;
  });
  // keep any extra original rows beyond data (none expected)
  const newTbl = tbl.slice(0, tbl.indexOf(rows[0])) + header + out.join("") + body.slice(data.length).join("") + "</w:tbl>";
  return x.slice(0, ts) + newTbl + x.slice(te);
}

// ------------------------------------------------------------------ content
const A = []; // [guidance text, blocks | null (delete), table data?]

// H1 guidance lines to delete
for (const g of [
  "Write this section last. One to two pages that let an investor understand Sanad without reading the rest.",
  "Who Sanad is as a company.", "Show that the problem is real, painful and common.", "Explain what Sanad is and how it works.",
  "Who the customers are and how big the opportunity is.",
  "How Sanad earns money and whether each customer is profitable.", "How Sanad finds and wins customers.", "How Sanad runs day to day.",
  "Investors invest in people. Show why this team can deliver.", "Show that Sanad handles sensitive data and safety responsibly.",
  "The numbers behind the plan. Keep the detailed model in a separate spreadsheet and summarize it here.",
  "What you are asking from investors and what they get.", "Supporting material.",
]) A.push([g, null, null, true]);

A.push(["What is already built, pilot users, partners, sign-ups.", [
  ["p", "Sanad is in development and has not launched yet. Its core features, including user accounts, family groups, emergency contacts, live location, safe zones, SOS alerts with escalation and SMS alerts, are being built and tested on Android together with the family web dashboard. None of these features is final yet."],
  ["p", "The business groundwork is in place: the problem, target customers, competitors and business model have been defined, and an initial market study has been completed. Sanad has no users, partners or revenue yet. The next milestones are customer interviews, a landing page with a pilot waitlist, a closed pilot and the public launch on Android."],
  ["p", "Funding to date: [amount invested so far, e.g. founder's own funds]."],
]]);
A.push(["How much you are asking for and what it will achieve.", [
  ["p", "Sanad is seeking [amount] to finance the next [number] months of activity. The funds will be used to complete and test the MVP, run a closed pilot, launch publicly on Android, build the first marketing campaigns and cover legal, privacy and company setup costs."],
  ["p", "With this funding, Sanad aims to reach [number] registered users and [number] paying subscribers, and to prove that alerts are reliable and that users are willing to pay. Section 13 details the amount, the use of funds and the investor offer."],
]]);
A.push(["Results of interviews, surveys and the landing page: how many people, what they said, what they would pay.",
  [["p", "Sanad will validate demand before launch through three methods. This section will be completed with the results."]],
  [["Interviews", "Target: 20 to 30 people from the first target segment", "[To be completed after the interviews]"],
   ["Survey", "Target: [number] respondents", "[To be completed after the survey]"],
   ["Landing page / waitlist", "Target: [number] sign-ups", "[To be completed after the landing page campaign]"]]]);

A.push(["What the product cannot do yet and how you handle it (iOS automatic calls, calling 140, Android Auto rules, battery).", [
  ["p", "Some technical limits apply to any safety app. Sanad states them openly and designs around them."],
  ["b", "Automatic calls on iPhone.", "iOS does not allow apps to place phone calls automatically. On iPhone, Sanad sends alerts by push notification and SMS and shows a one-tap call button. Automatic calls are available on Android only."],
  ["b", "Calling emergency services (140).", "Sanad does not call 140 automatically. Doing so without an agreement with the Lebanese Red Cross would send false alarms to emergency services. Contacts decide whether to call 140, and the user has a direct call button. Direct integration will only be considered under a formal agreement."],
  ["b", "Android Auto and Apple CarPlay.", "Both platforms accept only certain types of apps, such as messaging and calling apps. Sanad's in-car features will be designed within these rules."],
  ["b", "Battery use.", "Continuous location tracking drains the battery. Sanad adjusts how often it records location depending on the situation, for example more often during a trip or an active alert."],
  ["b", "Background restrictions.", "Some Android phone brands stop apps running in the background to save battery. Sanad guides users through the settings needed to keep protection active, and tests the main brands sold in Lebanon."],
  ["b", "Location accuracy.", "GPS is less accurate indoors and in dense areas. Sanad always sends the best available location with its accuracy and the time it was recorded."],
  ["b", "No network coverage.", "SMS fallback needs at least a mobile signal. Where there is no network at all, the alert is sent as soon as a signal returns."],
  ["b", "Accident and fall detection.", "Sensor-based detection can produce false alarms and can miss some incidents. The 30-second countdown limits false alarms, and Sanad labels these events as possible incidents, never as confirmed ones. Detection will be tested across phones, vehicles and road conditions before release."],
]]);
A.push(["What is done, what comes next and what comes later.",
  [["p", "Sanad is developed in phases, each tested with real users before the next begins."]],
  [["Phase 1 – MVP", "Accounts, emergency contacts, manual SOS with escalation, live location, safe zones, family groups, SMS fallback, family web dashboard, Android app", "In development – target launch [date]"],
   ["Phase 2", "Accident and fall detection on the phone, push notifications, restricted zones, speed alerts, prototypes of the bracelet and car devices", "Planned – [date]"],
   ["Phase 3", "Daily check-ins, inactivity alerts, medication reminders, iOS app, Android Auto and Apple CarPlay, Sanad devices", "Planned – [date]"],
   ["Year 3 – Business", "Organization dashboard and business plans for schools, insurers, NGOs, security companies and employers", "Planned – year 3"]]]);

A.push(["Subscriptions, hardware sales, B2B contracts, partnerships.", [
  ["b", "Consumer subscriptions.", "Individual and Family plans, paid monthly or yearly after a 15-day free trial. This is Sanad's main source of revenue in the first two years."],
  ["b", "Business subscriptions.", "Plans for schools, insurers, NGOs, security companies and employers, priced per user or per organization, from year 3."],
  ["b", "Hardware sales.", "Sale of the Sanad bracelet and car devices, on their own or bundled with a subscription, once the devices are ready."],
  ["b", "Partnerships.", "Agreements with insurers, telecom operators or other companies that offer Sanad to their own customers, for example as part of an insurance policy or a mobile plan."],
]]);
A.push(["What each plan includes and costs. State whether prices are per person, family or device.",
  [["p", "Prices below are initial hypotheses and will be confirmed through pilot testing. All plans start with a 15-day free trial of every feature."]],
  [["Free trial (15 days)", "All features, for every new user", "Free", "Free"],
   ["Individual", "All personal and driver safety features for one person", "About USD 4 (per person)", "[Yearly price]"],
   ["Family", "Family groups, live location, zones and alerts for several members", "[Price, per family or per person – to be decided]", "[Yearly price]"],
   ["Business", "Organization dashboard and member management (from year 3)", "[Price per user]", "[Yearly price]"]]]);
A.push(["Trial length, what is included, and the expected share of users who pay.", [
  ["p", "Every new user gets full access to all features for 15 days. Before the trial ends, the app reminds the user and invites them to choose a plan."],
  ["p", "The financial plan assumes that 20% of registered users become paying subscribers in year 1, rising to 25% in year 2 and 30% in year 3 as the product improves and new modules are added. These rates are planning assumptions and will be replaced with real figures from the pilot."],
  ["p", "If a user does not subscribe after the trial: [to be decided – recommended approach: keep the basic SOS button active so that no user is left without a way to ask for help, and lock the other features]."],
  ["p", "Payment will be handled through the app stores, with local payment options to be confirmed for users who do not have an international card."],
]]);
A.push(["Per paying customer: revenue, direct costs (SMS, cloud, store fees), acquisition cost, lifetime value.",
  [["p", "Unit economics show whether each paying customer is profitable. Values will be confirmed during the pilot."]],
  [["Average revenue per user (monthly)", "About USD 3.40", "USD 4 subscription minus the 15% app store fee on subscriptions"],
   ["Direct cost per user (monthly)", "[Amount]", "SMS, cloud hosting and maps divided by the number of paying users"],
   ["Customer acquisition cost (CAC)", "[Amount]", "Marketing and sales costs divided by the number of new paying users"],
   ["Customer lifetime value (LTV)", "[Amount]", "(Revenue per user minus direct cost per user) × average number of months a user stays subscribed"],
   ["LTV / CAC", "Target: 3 or more", "LTV divided by CAC; a ratio of 3 or more is generally considered healthy"]]]);

A.push(["Name, logo, tone of voice, languages.", [
  ["b", "Name.", "Sanad (سند) means \"support\" in Arabic: someone you can lean on. The name reflects the promise that no one faces an emergency alone."],
  ["b", "Tone.", "Reassuring, clear and honest. Sanad avoids fear-based messages and exaggerated safety claims, and always explains what the app does and does not do."],
  ["b", "Languages.", "Arabic and English, with French to be considered based on customer feedback."],
  ["b", "Visual identity.", "[Logo and visual identity – in progress]."],
  ["b", "Online presence.", "Website and accounts on Instagram, TikTok, LinkedIn and Facebook, secured under the Sanad name."],
]]);
A.push(["Instagram, TikTok, LinkedIn, Facebook, website, influencers, awareness campaigns.", [
  ["b", "Instagram and TikTok.", "Short videos showing real situations, how an alert works and tips on personal and road safety. These are the main channels for the first target segment."],
  ["b", "Facebook.", "Content for parents and families, who are the target of the Family plan."],
  ["b", "LinkedIn.", "The founder's story, partnership announcements and conversations with insurers, schools and employers."],
  ["b", "Website.", "Explains the product, pricing and privacy approach, and collects pilot sign-ups."],
  ["b", "Influencers.", "Collaborations with credible Lebanese creators who demonstrate the app honestly, without fear-based messages."],
  ["b", "Awareness campaigns.", "Road safety and personal safety campaigns, ideally with NGOs or public partners, which build trust in the brand."],
  ["b", "Referrals.", "A referral programme rewarding users who invite friends and family, launched once the product is reliable."],
]]);
A.push(["How you get the first pilot users and the first 100 customers.", [
  ["p", "Sanad will win its first customers step by step:"],
  ["b", "1.", "Interview 20 to 30 people from the first target segment to confirm the need and the price."],
  ["b", "2.", "Launch a landing page explaining Sanad and collecting sign-ups for the pilot."],
  ["b", "3.", "Recruit a small group of pilot users through personal networks, universities and online communities."],
  ["b", "4.", "Observe how pilot users set up the app, trigger alerts and receive them, and fix any problem before the public launch."],
  ["b", "5.", "Launch publicly on Android and ask satisfied pilot users for referrals and testimonials."],
  ["b", "6.", "Start paid campaigns on Instagram and TikTok only once the product is stable, and track activation and retention, not only downloads."],
]]);
A.push(["Red Cross, insurers, schools, NGOs, telecom and SMS providers.", [
  ["b", "Lebanese Red Cross.", "Consultation on how Sanad's alerts can best support emergency response, and a possible future agreement. Sanad will not claim any partnership or integration without a written agreement."],
  ["b", "Insurance companies.", "Offering Sanad to car and health insurance clients as a safety benefit."],
  ["b", "Schools and universities.", "Student safety programmes and awareness sessions, which also reach parents."],
  ["b", "NGOs.", "Road safety and women's safety campaigns, and safety for field staff."],
  ["b", "Telecom operators and SMS providers.", "Reliable SMS delivery for alerts and, later, possible bundles with mobile plans."],
  ["b", "Lebanese tracking and security companies.", "Possible cooperation on hardware, installation and distribution (see section 6.2)."],
]]);
A.push(["How and when you sell to organizations.", [
  ["p", "Sanad will start selling to organizations in year 3, once the consumer product is proven. The approach will be:"],
  ["b", "", "Identify a small number of organizations with a clear need, such as a school, an insurer and an employer with staff on the road."],
  ["b", "", "Offer each a short paid pilot with clear goals, such as the number of users enrolled and the reliability of alerts."],
  ["b", "", "Use the pilot results to sign yearly contracts, priced per user or per organization."],
  ["b", "", "Build the organization dashboard based on what these first clients need."],
]]);

A.push(["Who watches alerts (family only, or Sanad staff), hours covered, and what happens when nobody responds.", [
  ["p", "Alerts go directly from the user to their chosen emergency contacts. The Sanad team does not receive, monitor or forward emergencies, and Sanad does not run a 24/7 monitoring centre."],
  ["p", "The Sanad operations team is responsible for keeping the platform working as it should. It monitors the system around the clock through automatic alerts, checks that alerts and SMS messages are delivered, fixes technical issues and supports users."],
  ["p", "If no contact responds, the app keeps notifying contacts in order of priority and shows the user a direct button to call 140 (see section 4.6)."],
]]);
A.push(["Support channels, response times, languages.", [
  ["b", "Channels.", "In-app help centre, email and WhatsApp."],
  ["b", "Languages.", "Arabic and English."],
  ["b", "Response time.", "[Target response time, e.g. within 24 hours]. Technical problems that affect alert delivery are treated as the highest priority."],
  ["b", "Self-service.", "Guides and short videos explaining setup, permissions and how alerts work."],
]]);
A.push(["Cloud, SMS and voice, maps, hardware manufacturers.", [
  ["b", "Cloud hosting.", "[Cloud provider and hosting region]."],
  ["b", "SMS and voice.", "[SMS provider], with a second provider as backup so that alerts are still delivered if one fails."],
  ["b", "Push notifications.", "Firebase Cloud Messaging for Android and Apple Push Notification service for iOS."],
  ["b", "Maps and location.", "[Maps provider]."],
  ["b", "Hardware.", "Manufacturers to be selected after comparing ready-made devices, customized models and custom design (see section 4.5)."],
]]);
A.push(["Architecture summary, data security, backups, monitoring.", [
  ["b", "Architecture.", "Mobile app, a central back end that handles accounts and alerts, a database, notification services (push and SMS) and the web dashboards. The back end is built as one modular system, which can be split later if needed."],
  ["b", "Data security.", "Data encrypted in transit and at rest, strict access rights, two-factor login for the Sanad team, and records of every sensitive action."],
  ["b", "Reliability.", "Retries and a backup SMS provider for alerts, and protection against duplicate or lost alerts."],
  ["b", "Backups.", "Regular backups of critical data, with restoration tested."],
  ["b", "Monitoring.", "Continuous monitoring of the system, alert delivery times and errors, with automatic warnings to the team."],
  ["b", "Testing.", "Security testing before the public launch, including an external penetration test."],
]]);

A.push(["Background, skills and role.", [
  ["b", "Name.", "[Founder name]"],
  ["b", "Background.", "[Education and professional experience]"],
  ["b", "Skills.", "[Main skills, e.g. software development, product, business]"],
  ["b", "Role in Sanad.", "[e.g. Founder and CEO: product vision, development, partnerships, fundraising]"],
  ["b", "Why this founder.", "[Personal motivation and what makes you the right person to build Sanad]"],
]]);
A.push(["Roles needed now and later.",
  [["p", "Sanad will start with a lean team and add roles as the product and customer base grow."]],
  [["Software engineer", "Mobile and back-end development, integrations, security and testing", "Full-time", "Now"],
   ["UI/UX designer", "User research, wireframes, prototypes and usability testing", "Part-time or project", "Before launch"],
   ["QA tester", "Testing on different phones, networks and alert scenarios", "Part-time", "Before the pilot"],
   ["Business development", "Partnerships, marketing and, later, business sales", "Part-time, then full-time", "From launch"],
   ["Hardware specialist", "Device feasibility, prototypes, certification and suppliers", "Project-based", "Phase 3"]]]);
A.push(["Legal, technical, business or medical advisors.", [
  ["p", "Sanad plans to build a small advisory group:"],
  ["b", "Legal and privacy advisor.", "[Name] – company setup, contracts, data protection and liability."],
  ["b", "Technical advisor.", "[Name] – architecture, security and reliability."],
  ["b", "Business advisor.", "[Name] – strategy, fundraising and partnerships."],
  ["b", "Medical or emergency response advisor.", "[Name] – alert design, medical profile and relations with emergency services."],
]]);

A.push(["Registration, Sanad trademark, domain, ownership of code.", [
  ["p", "Sanad will be registered as a company in Lebanon before its public launch (see section 2.3). The Sanad name and logo will be registered as a trademark, and the domain name and social media accounts will be secured under the company. All software, designs and documentation will belong to the company, including work done by freelancers, through written agreements."],
]]);
A.push(["Compliance with Lebanese Law 81/2018, where data is hosted, retention and deletion.", [
  ["p", "Sanad processes sensitive personal data, including precise location, emergency contacts and, optionally, medical information. It will comply with Lebanese Law No. 81 of 2018 on Electronic Transactions and Personal Data."],
  ["b", "Data collected.", "Only the data needed for each feature. Medical information is optional."],
  ["b", "Hosting.", "[Hosting location], with legal advice on any transfer of data outside Lebanon."],
  ["b", "Retention.", "Location history is kept for a limited period, [period], then deleted."],
  ["b", "User rights.", "Users can see, correct and delete their data, and delete their account at any time."],
  ["b", "Documents.", "A clear privacy policy and terms of use, reviewed by a lawyer, published on the website and in the app."],
]]);
A.push(["Consent before tracking, parental consent for kids.", [
  ["b", "Consent first.", "No one's location is shared without their consent. Family groups work by invitation, and each member can see who follows them and stop sharing at any time."],
  ["b", "Children.", "Accounts for minors are created with a parent's consent, and children are told in simple terms that their location is shared."],
  ["b", "No hidden tracking.", "Sanad always shows when location is being shared and never allows secret tracking of another person."],
]]);
A.push(["What Sanad does not guarantee, disclaimers, product liability insurance.", [
  ["p", "Sanad helps people alert their contacts. It does not replace emergency services and cannot guarantee that help will arrive, since delivery depends on network coverage, phone settings and the response of contacts."],
  ["b", "Clear limits.", "These limits are explained in the terms of use, during setup and on the website."],
  ["b", "Honest marketing.", "Sanad will not promise rescue, medical diagnosis or 24/7 monitoring."],
  ["b", "Insurance.", "Sanad will take out professional and product liability insurance, especially before launching its devices."],
]]);
A.push(["Status of the agreement with the Lebanese Red Cross (140).", [
  ["p", "Status: [no contact yet / first meeting planned / in discussion]."],
  ["p", "Sanad does not call 140 automatically and does not present itself as a partner of the Lebanese Red Cross. Sanad plans to consult the Red Cross on how alerts can best support emergency response. Any direct integration will only happen under a written agreement, after testing."],
]]);
A.push(["CE, TRA type approval in Lebanon, import and customs.", [
  ["p", "Before selling its devices, Sanad will obtain the required certifications: CE marking, type approval from the Telecommunications Regulatory Authority (TRA) for any device using radio or a SIM, and the import and customs clearances needed to bring devices into Lebanon. Batteries and electrical safety will also be checked against the applicable standards."],
]]);

A.push(["Price, paying share of users, growth rate, churn, costs per user.", [
  ["b", "Price.", "USD 4 per paying user per month."],
  ["b", "Users.", "5,000 registered users at the end of year 1, 10,000 at the end of year 2 and 20,000 at the end of year 3."],
  ["b", "Paying share.", "20% in year 1, 25% in year 2 and 30% in year 3."],
  ["b", "Growth.", "Users are assumed to grow steadily during each year."],
  ["b", "App store fees.", "15% of subscription revenue."],
  ["b", "Monthly churn.", "[Share of paying users who cancel each month]."],
  ["b", "Direct cost per user.", "[SMS, cloud and maps cost per user per month]."],
  ["p", "These assumptions come from Sanad's initial plan and will be updated with pilot data. The detailed model is kept in a separate spreadsheet."],
]]);
A.push(["One-time costs before and at launch.",
  [["p", "One-time costs to be confirmed with quotes."]],
  [["Company registration and legal", "[Amount]", "Registration, lawyer fees, trademark, privacy policy and terms"],
   ["App design and development", "[Amount]", "Completing the MVP and the family web dashboard"],
   ["Hardware prototypes", "[Amount]", "Phase 3, after the app is validated"],
   ["Hardware certification", "[Amount]", "CE and TRA type approval"],
   ["Branding and website", "[Amount]", "Logo, visual identity and website"],
   ["Launch marketing", "[Amount]", "Content, campaigns and influencers"],
   ["Equipment", "[Amount]", "Test phones and computers"],
   ["Total", "[Total]", ""]]]);
A.push(["Recurring costs each month.",
  [["p", "Monthly costs, to be confirmed with supplier prices."]],
  [["Cloud hosting and maps", "[Amount]", "Grows with the number of users"],
   ["SMS and voice", "[Amount]", "Depends on the number of alerts and verification codes"],
   ["Device SIM plans", "[Amount]", "Only once devices with a SIM are launched"],
   ["Salaries", "[Amount]", "See the team plan in section 10.2"],
   ["Marketing", "[Amount]", "Social media campaigns and content"],
   ["Software subscriptions", "[Amount]", "Development, design and business tools"],
   ["App stores", "About 8", "Apple: USD 99 per year; Google: USD 25 one-time"],
   ["Customer support", "[Amount]", ""],
   ["Total", "[Total]", ""]]]);
A.push(["Separate registered users from paying users.",
  [["p", "Monthly revenue is shown at the end of each year. Yearly revenue assumes that paying users grow steadily during the year. Figures are gross, before app store fees."]],
  [["Year 1", "5,000", "1,000", "4,000", "24,000"],
   ["Year 2", "10,000", "2,500", "10,000", "84,000"],
   ["Year 3", "20,000", "6,000", "24,000", "204,000"]]]);
A.push(["Revenue, costs and profit or loss per year.",
  [["p", "Revenue figures come from the forecast above. Costs will be completed once the cost tables are confirmed."]],
  [["Revenue", "24,000", "84,000", "204,000"],
   ["Direct costs", "[Amount]", "[Amount]", "[Amount]"],
   ["Operating costs", "[Amount]", "[Amount]", "[Amount]"],
   ["Profit / loss", "[Amount]", "[Amount]", "[Amount]"]]]);
A.push(["How many months the current money lasts.", [
  ["p", "Runway is the number of months Sanad can operate with the money it has: available cash divided by the monthly net spending (costs minus revenue)."],
  ["p", "Current cash: [amount]. Monthly net spending: [amount]. Runway: [number] months. The funding requested in section 13 is designed to cover [number] months, until Sanad reaches [milestone]."],
]]);
A.push(["How many paying users are needed to cover monthly costs, and when you expect to reach it.", [
  ["p", "Sanad breaks even when the margin from paying users covers its fixed monthly costs:"],
  ["p", "Paying users needed = monthly fixed costs ÷ (revenue per user − direct cost per user)."],
  ["p", "For example, with revenue of about USD 3.40 per user after app store fees, every USD 1,000 of fixed monthly costs requires roughly 300 paying users, before direct costs. With fixed monthly costs of [amount], Sanad needs about [number] paying users, which it expects to reach in [month and year]."],
]]);

A.push(["Total amount and the period it covers.", [
  ["p", "Sanad is seeking [amount] to cover [number] months, from the completion of the MVP to [milestone, e.g. 1,000 paying subscribers]."],
]]);
A.push(["Where the money goes.",
  [["p", "Planned use of the funds:"]],
  [["Product development", "[Amount]", "[%]"], ["Hardware", "[Amount]", "[%]"], ["Marketing and sales", "[Amount]", "[%]"],
   ["Team", "[Amount]", "[%]"], ["Legal and compliance", "[Amount]", "[%]"], ["Reserve", "[Amount]", "[%]"], ["Total", "[Total]", "100%"]]]);
A.push(["Own money, grants, incubators, angel investors, NGO or donor funding.", [
  ["p", "Sanad will combine several sources of funding:"],
  ["b", "Founder's own funds.", "[Amount] invested so far."],
  ["b", "Grants and competitions.", "Startup and innovation grants, and competitions for social impact and safety projects."],
  ["b", "Incubators and accelerators.", "Lebanese and regional programmes that offer funding, mentoring and connections."],
  ["b", "Angel investors.", "Individual investors, including members of the Lebanese diaspora interested in safety and technology."],
  ["b", "NGO and donor funding.", "Support for road safety, women's safety or elderly care programmes that use Sanad."],
]]);
A.push(["Equity offered, valuation, and how investors could get a return later.", [
  ["b", "Offer.", "[Percentage of equity] in exchange for [amount], at a valuation of [amount]."],
  ["b", "Investor rights.", "[Board seat, information rights, other terms]."],
  ["b", "Return.", "Investors could obtain a return through the sale of Sanad to a larger company, such as an insurer, a telecom operator or a regional technology or safety company, or through later funding rounds as Sanad expands in the region."],
]]);

// sections whose table follows the H1 guidance
A.push(["The timeline from today to launch and growth.",
  [["p", "Key milestones from today to growth. Dates will be set once funding is confirmed."]],
  [["Customer interviews done", "[Date]", "20 to 30 interviews completed and analysed", "Planned"],
   ["Landing page live", "[Date]", "Page online and collecting pilot sign-ups", "Planned"],
   ["MVP complete", "[Date]", "Core features working reliably on Android", "In development"],
   ["Closed pilot", "[Date]", "Pilot users active; alert reliability meets target", "Planned"],
   ["Public launch", "[Date]", "App available on Google Play", "Planned"],
   ["First 100 paying users", "[Date]", "100 users subscribed after the free trial", "Planned"],
   ["Hardware prototype", "[Date]", "Working prototype tested", "Planned"],
   ["B2B launch", "Year 3", "First paid pilot with an organization", "Planned"]]]);
A.push(["The numbers you will track to know if Sanad is working.",
  [["p", "Sanad will track a small set of measures, starting with the reliability of alerts. Targets are initial proposals and will be adjusted after the pilot."]],
  [["Alert delivery success rate", "99% or more", "Alerts delivered to at least one contact ÷ alerts sent"],
   ["Time to deliver an alert", "Under 30 seconds", "Time between the alert being sent and its delivery to the first contact"],
   ["False alarm rate", "Under 5% of alerts sent", "Alerts cancelled or reported as false ÷ alerts sent"],
   ["Active users", "Growing every month", "Users who open the app or have protection active in a month"],
   ["Retention after 30 days", "40% or more", "Users still active 30 days after sign-up"],
   ["Free-to-paid conversion", "20% in year 1", "Users who subscribe ÷ users who finished the free trial"],
   ["Monthly recurring revenue", "USD 4,000 by end of year 1", "Paying users × monthly price"],
   ["Customer acquisition cost", "[Target]", "Marketing and sales costs ÷ new paying users"]]]);
A.push(["The main risks and what you will do about them.",
  [["p", "The main risks and how Sanad will manage them."]],
  [["Alert fails to reach contacts", "Medium", "High", "Backup SMS provider, retries, delivery tracking, continuous monitoring and testing"],
   ["False alarms", "High", "Medium", "Hold-to-send SOS, 30-second countdown, easy cancel and testing of detection"],
   ["Data breach", "Low", "High", "Encryption, strict access rights, security testing, data kept to a minimum"],
   ["Low willingness to pay", "Medium", "High", "Validate the price before launch, free trial, adjust plans based on pilot results"],
   ["Hardware delays or cost", "High", "Medium", "Hardware only after the app is validated; compare ready-made and custom devices"],
   ["Running out of cash", "Medium", "High", "Lean team, phased spending, track runway monthly, raise funds early"],
   ["No agreement with emergency services", "Medium", "Low", "Sanad works without it: contacts decide whether to call 140"],
   ["Competitors add similar features", "Medium", "Medium", "Focus on local needs, partnerships and an all-in-one service"]]]);
A.push(["Decisions still to be made, with the date you will decide.",
  [["p", "Decisions already taken and decisions still open."]],
  [["First target segment", "Decided: individuals and drivers aged 18 to 35 in Beirut and Mount Lebanon", "Decided"],
   ["Bracelet / car plug connection", "Bluetooth through the phone, or built-in SIM", "[Date]"],
   ["Pricing unit", "Per person or per family for the Family plan", "[Date]"],
   ["Data hosting location", "Lebanon, or a cloud region abroad (with legal advice)", "[Date]"],
   ["Who handles alerts", "Decided: emergency contacts only; the Sanad team does not handle emergencies", "Decided"],
   ["SOS hold time", "3 seconds or 10 seconds", "[Date]"],
   ["After the free trial", "Keep basic SOS active, or lock all features", "[Date]"],
   ["Legal structure", "SARL or SAL (with a Lebanese lawyer)", "[Date]"]]]);

A.push(["Accident flow, SOS flow, family flow (from sanad_flows.drawio).", [
  ["p", "[Insert the flow diagrams exported from sanad_flows.drawio: accident flow, SOS flow and family flow.]"],
]]);
A.push(["List of related documents: PRD, architecture, privacy policy, terms, financial model, pitch deck, partnership agreements.", [
  ["p", "The following documents support this plan and are available on request:"],
  ["b", "", "Product Requirements Document (PRD)"],
  ["b", "", "Software Architecture Document"],
  ["b", "", "Privacy Policy and Terms of Use"],
  ["b", "", "Financial model (36-month spreadsheet)"],
  ["b", "", "Pitch deck"],
  ["b", "", "Market research and competitor analysis"],
  ["b", "", "Partnership agreements (when signed)"],
]]);
A.push(["Definitions of terms used in this plan (SOS, MVP, CAC, LTV, MRR, OBD-II).", [
  ["b", "B2C / B2B.", "Business to consumer (selling to individuals and families) / business to business (selling to organizations)."],
  ["b", "CAC (customer acquisition cost).", "The average marketing and sales cost of winning one new paying customer."],
  ["b", "Churn.", "The share of paying users who cancel their subscription in a given period."],
  ["b", "Escalation.", "Alerting the next emergency contact when the previous one does not respond."],
  ["b", "Geofence (safe or restricted zone).", "A virtual area on the map that triggers an alert when someone enters or leaves it."],
  ["b", "LTV (customer lifetime value).", "The total margin a paying customer brings over the whole time they stay subscribed."],
  ["b", "MRR (monthly recurring revenue).", "Revenue from subscriptions in one month."],
  ["b", "MVP (minimum viable product).", "The first version of the product with only the features needed to launch and learn from users."],
  ["b", "OBD-II.", "The diagnostic port found in most cars, which gives access to data from the vehicle."],
  ["b", "SOS.", "An emergency alert sent by the user to ask for help."],
  ["b", "TAM / SAM / SOM.", "Total market, serviceable market and obtainable market (see section 5.3)."],
  ["b", "TRA.", "Telecommunications Regulatory Authority of Lebanon, which approves devices using radio or a SIM."],
]]);

// ------------------------------------------------------------------ apply
(async () => {
  const zip = await JSZip.loadAsync(fs.readFileSync(p));
  let x = await zip.file("word/document.xml").async("string");
  let done = 0;
  for (const [guide, blocks, table, optional] of A) {
    const h = findPara(x, guide);
    if (h.length !== 1) { if (optional && h.length === 0) continue; die(`guidance found ${h.length} times: ${guide.slice(0, 60)}`); }
    const [s, e] = h[0];
    const xml = blocks ? render(blocks) : "";
    x = x.slice(0, s) + xml + x.slice(e);
    if (table) x = fillTable(x, s, table);
    done++;
  }
  // 4.1 consistency
  const o41 = ">Mobile app (Android and iOS). <";
  if (x.split(o41).length === 2) x = x.replace(o41, ">Mobile app (Android first, iOS in a later phase). <");
  if (!balanced(x)) die("balance check failed");
  zip.file("word/document.xml", x);
  fs.writeFileSync(p, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
  console.log("saved; items applied: " + done + " of " + A.length);
})();
