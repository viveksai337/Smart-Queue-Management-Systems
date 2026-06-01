const fs = require("fs");
const path = require("path");

const bundlePath = path.join(__dirname, "..", "assets", "index-doubt7bc.js");
let bundle = fs.readFileSync(bundlePath, "utf8");

if (bundle.includes("SQMS_SECTIONS=")) {
  console.log("Compiled SQMS bundle is already updated.");
  process.exit(0);
}

const sections = {
  healthcare: { label: "Healthcare & Medical Services", emoji: "\u{1F3E5}", color: "text-red-400", bg: "bg-red-500/15 border-red-400/30" },
  banking: { label: "Banking & Financial Services", emoji: "\u{1F3E6}", color: "text-blue-400", bg: "bg-blue-500/15 border-blue-400/30" },
  government: { label: "Government Services", emoji: "\u{1F3DB}\u{FE0F}", color: "text-amber-400", bg: "bg-amber-500/15 border-amber-400/30" },
  education: { label: "Education Sector", emoji: "\u{1F393}", color: "text-indigo-400", bg: "bg-indigo-500/15 border-indigo-400/30" },
  transportation: { label: "Transportation & Travel", emoji: "\u{1F68C}", color: "text-green-400", bg: "bg-green-500/15 border-green-400/30" },
  retail: { label: "Retail & Shopping", emoji: "\u{1F6D2}", color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/30" },
  hospitality: { label: "Food & Hospitality", emoji: "\u{1F37D}\u{FE0F}", color: "text-rose-400", bg: "bg-rose-500/15 border-rose-400/30" },
  utilities: { label: "Public Utility Services", emoji: "\u{1F4A1}", color: "text-blue-400", bg: "bg-blue-500/15 border-blue-400/30" },
  entertainment: { label: "Entertainment & Recreation", emoji: "\u{1F3AD}", color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/30" },
  employment: { label: "Employment & Recruitment", emoji: "\u{1F4BC}", color: "text-green-400", bg: "bg-green-500/15 border-green-400/30" },
  legal: { label: "Legal & Judicial Services", emoji: "\u{2696}\u{FE0F}", color: "text-amber-400", bg: "bg-amber-500/15 border-amber-400/30" },
  religious: { label: "Religious & Spiritual Places", emoji: "\u{1F64F}", color: "text-rose-400", bg: "bg-rose-500/15 border-rose-400/30" },
  telecom: { label: "Telecom & Communication Services", emoji: "\u{1F4F1}", color: "text-blue-400", bg: "bg-blue-500/15 border-blue-400/30" },
  logistics: { label: "Logistics & Supply Chain", emoji: "\u{1F4E6}", color: "text-indigo-400", bg: "bg-indigo-500/15 border-indigo-400/30" },
  industrial: { label: "Manufacturing & Industrial Operations", emoji: "\u{1F3ED}", color: "text-amber-400", bg: "bg-amber-500/15 border-amber-400/30" },
  corporate: { label: "Corporate & Office Services", emoji: "\u{1F3E2}", color: "text-blue-400", bg: "bg-blue-500/15 border-blue-400/30" },
  events: { label: "Events & Conferences", emoji: "\u{1F39F}\u{FE0F}", color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/30" },
  tourism: { label: "Tourism Services", emoji: "\u{1F5FA}\u{FE0F}", color: "text-green-400", bg: "bg-green-500/15 border-green-400/30" },
  emergency: { label: "Emergency & Disaster Services", emoji: "\u{1F6A8}", color: "text-red-400", bg: "bg-red-500/15 border-red-400/30" },
  digital: { label: "Digital & Virtual Queues", emoji: "\u{1F4BB}", color: "text-indigo-400", bg: "bg-indigo-500/15 border-indigo-400/30" },
  other: { label: "Other High-Traffic Queue Locations", emoji: "\u{1F4CD}", color: "text-slate-400", bg: "bg-slate-500/15 border-slate-400/30" }
};

const tokenStyles = {
  MED: { bg: "bg-red-500/15", text: "text-red-400", border: "border-red-400/30", label: "Healthcare" },
  HOS: { bg: "bg-red-500/15", text: "text-red-400", border: "border-red-400/30", label: "Healthcare" },
  BNK: { bg: "bg-blue-500/15", text: "text-blue-400", border: "border-blue-400/30", label: "Banking" },
  GOV: { bg: "bg-amber-500/15", text: "text-amber-400", border: "border-amber-400/30", label: "Government" },
  EDU: { bg: "bg-indigo-500/15", text: "text-indigo-400", border: "border-indigo-400/30", label: "Education" },
  TRN: { bg: "bg-green-500/15", text: "text-green-400", border: "border-green-400/30", label: "Transport" },
  RTL: { bg: "bg-purple-400/10", text: "text-purple-400", border: "border-purple-400/30", label: "Retail" },
  FOD: { bg: "bg-rose-500/15", text: "text-rose-400", border: "border-rose-400/30", label: "Hospitality" },
  UTL: { bg: "bg-blue-500/15", text: "text-blue-400", border: "border-blue-400/30", label: "Utilities" },
  ENT: { bg: "bg-purple-400/10", text: "text-purple-400", border: "border-purple-400/30", label: "Entertainment" },
  JOB: { bg: "bg-green-500/15", text: "text-green-400", border: "border-green-400/30", label: "Employment" },
  LAW: { bg: "bg-amber-500/15", text: "text-amber-400", border: "border-amber-400/30", label: "Legal" },
  RLG: { bg: "bg-rose-500/15", text: "text-rose-400", border: "border-rose-400/30", label: "Religious" },
  TEL: { bg: "bg-blue-500/15", text: "text-blue-400", border: "border-blue-400/30", label: "Telecom" },
  LOG: { bg: "bg-indigo-500/15", text: "text-indigo-400", border: "border-indigo-400/30", label: "Logistics" },
  IND: { bg: "bg-amber-500/15", text: "text-amber-400", border: "border-amber-400/30", label: "Industrial" },
  COR: { bg: "bg-slate-500/15", text: "text-slate-400", border: "border-slate-400/30", label: "Corporate" },
  EVT: { bg: "bg-purple-400/10", text: "text-purple-400", border: "border-purple-400/30", label: "Events" },
  TOR: { bg: "bg-green-500/15", text: "text-green-400", border: "border-green-400/30", label: "Tourism" },
  EMR: { bg: "bg-red-500/15", text: "text-red-400", border: "border-red-400/30", label: "Emergency" },
  DIG: { bg: "bg-indigo-500/15", text: "text-indigo-400", border: "border-indigo-400/30", label: "Digital" },
  OTH: { bg: "bg-slate-500/15", text: "text-slate-400", border: "border-slate-400/30", label: "Other" },
  RTO: { bg: "bg-green-500/15", text: "text-green-400", border: "border-green-400/30", label: "RTO" },
  PSP: { bg: "bg-indigo-500/15", text: "text-indigo-400", border: "border-indigo-400/30", label: "Passport" },
  HTL: { bg: "bg-rose-500/15", text: "text-rose-400", border: "border-rose-400/30", label: "Hotel" },
  GEN: { bg: "bg-slate-500/15", text: "text-slate-400", border: "border-slate-400/30", label: "General" }
};

function replaceOnce(search, replacement, label) {
  const count = bundle.split(search).length - 1;
  if (count !== 1) {
    throw new Error(`${label}: expected one match, found ${count}`);
  }
  bundle = bundle.replace(search, replacement);
}

replaceOnce(
  "},pL=()=>",
  `},SQMS_SECTIONS=${JSON.stringify(sections)},pL=()=>`,
  "shared section catalog"
);

const oldUserCategories = 'T={government:{label:"Government",emoji:"\u{1F3DB}\u{FE0F}",color:"text-blue-400",bg:"bg-blue-400/10 border-blue-400/30"},private:{label:"Private",emoji:"\u{1F3E5}",color:"text-emerald-400",bg:"bg-emerald-400/10 border-emerald-400/30"},specialty:{label:"Specialty",emoji:"\u{2695}\u{FE0F}",color:"text-purple-400",bg:"bg-purple-400/10 border-purple-400/30"}},U=e.filter(_=>_.name.toLowerCase().includes(l.toLowerCase())||_.location.toLowerCase().includes(l.toLowerCase())),$={government:U.filter(_=>_.category==="government"),private:U.filter(_=>_.category==="private"),specialty:U.filter(_=>_.category==="specialty")},q=U.length';
replaceOnce(
  oldUserCategories,
  'T=SQMS_SECTIONS,U=e.filter(_=>_.name.toLowerCase().includes(l.toLowerCase())||_.location.toLowerCase().includes(l.toLowerCase())),$=Object.fromEntries(Object.keys(T).map(_=>[_,U.filter(R=>R.category===_)])),q=U.length',
  "user section grouping"
);

replaceOnce('children:["Find Hospitals ",', 'children:["Find Queue Services ",', "user page heading");
replaceOnce('children:"Select your city and book a token at any hospital"', 'children:"Select your city, choose a service section, and book a token"', "user page description");
replaceOnce('placeholder:"Search hospitals by name or address..."', 'placeholder:"Search services by name or address..."', "user search placeholder");
replaceOnce('className:"flex gap-2",children:[h.jsx("button",{onClick:()=>f("")', 'className:"flex flex-wrap gap-2",children:[h.jsx("button",{onClick:()=>f("")', "user section filter wrap");
replaceOnce('children:["hospitals found",s&&', 'children:["queue locations found",s&&', "user results label");
replaceOnce(
  'h.jsxs("div",{className:"flex gap-4 text-xs",children:[h.jsxs("span",{className:"text-blue-400",children:["\u{1F3DB}\u{FE0F} ",$.government.length," Govt"]}),h.jsxs("span",{className:"text-emerald-400",children:["\u{1F3E5} ",$.private.length," Private"]}),h.jsxs("span",{className:"text-purple-400",children:["\u{2695}\u{FE0F} ",$.specialty.length," Specialty"]})]})',
  'h.jsxs("div",{className:"flex gap-4 text-xs",children:[h.jsxs("span",{className:"text-indigo-400",children:[Object.values($).filter(_=>_.length>0).length," active sections"]}),h.jsxs("span",{className:"text-slate-400",children:[Object.keys(T).length," total sections"]})]})',
  "user results section totals"
);
replaceOnce('children:"No hospitals found matching your criteria"', 'children:"No queue locations found matching your criteria"', "user empty state");
replaceOnce('" ",B.label," Hospitals"', '" ",B.label', "user section heading");

const oldTokenStyles = 'HOS:{bg:"bg-red-500/15",text:"text-red-400",border:"border-red-400/30",label:"Hospital"},BNK:{bg:"bg-blue-500/15",text:"text-blue-400",border:"border-blue-400/30",label:"Bank"},GOV:{bg:"bg-amber-500/15",text:"text-amber-400",border:"border-amber-400/30",label:"Government"},RTO:{bg:"bg-green-500/15",text:"text-green-400",border:"border-green-400/30",label:"RTO"},PSP:{bg:"bg-indigo-500/15",text:"text-indigo-400",border:"border-indigo-400/30",label:"Passport"},HTL:{bg:"bg-rose-500/15",text:"text-rose-400",border:"border-rose-400/30",label:"Hotel"},GEN:{bg:"bg-slate-500/15",text:"text-slate-400",border:"border-slate-400/30",label:"General"}';
const newTokenStyles = Object.entries(tokenStyles)
  .map(([prefix, styles]) => `${prefix}:${JSON.stringify(styles)}`)
  .join(",");
const tokenStyleCount = bundle.split(oldTokenStyles).length - 1;
if (tokenStyleCount !== 2) {
  throw new Error(`queue token styles: expected two matches, found ${tokenStyleCount}`);
}
bundle = bundle.replaceAll(oldTokenStyles, newTokenStyles);

replaceOnce('children:"\u{1F3E5} Select Branch"', 'children:"\u{1F4C2} Select Section / Branch"', "admin queue branch label");
replaceOnce(
  'children:e.map(A=>h.jsxs("option",{value:A.id,className:"bg-slate-900",children:[A.name," (",A.city,")"]},A.id))',
  'children:Object.entries(SQMS_SECTIONS).map(([K,V])=>h.jsx("optgroup",{label:`${V.emoji} ${V.label}`,children:e.filter(A=>A.category===K).map(A=>h.jsxs("option",{value:A.id,className:"bg-slate-900",children:[A.name," (",A.city,")"]},A.id))},K))',
  "admin queue grouped branch options"
);

const sectionIcons = Object.fromEntries(Object.entries(sections).map(([id, section]) => [id, section.emoji]));
replaceOnce(
  'g={bank:"\u{1F3E6}",hospital:"\u{1F3E5}",government:"\u{1F3DB}\u{FE0F}",rto:"\u{1F697}",passport:"\u{1F6C2}"}',
  `g=${JSON.stringify(sectionIcons)}`,
  "admin branch icons"
);
replaceOnce("children:g[x.type]", 'children:g[x.type]||"\u{1F4CD}"', "admin branch icon fallback");
bundle = bundle.replaceAll('type:"bank",total_counters:5', 'type:"healthcare",total_counters:5');

const oldTypeOptions = 'children:[h.jsx("option",{value:"bank",className:"bg-dark-900",children:"\u{1F3E6} Bank"}),h.jsx("option",{value:"hospital",className:"bg-dark-900",children:"\u{1F3E5} Hospital"}),h.jsx("option",{value:"government",className:"bg-dark-900",children:"\u{1F3DB}\u{FE0F} Government"}),h.jsx("option",{value:"rto",className:"bg-dark-900",children:"\u{1F697} RTO"}),h.jsx("option",{value:"passport",className:"bg-dark-900",children:"\u{1F6C2} Passport"})]';
const newTypeOptions = `children:[${Object.entries(sections)
  .map(([id, section]) => `h.jsx("option",{value:${JSON.stringify(id)},className:"bg-dark-900",children:${JSON.stringify(`${section.emoji} ${section.label}`)}})`)
  .join(",")}]`;
replaceOnce(oldTypeOptions, newTypeOptions, "admin branch type options");

replaceOnce(
  'children:"AI-powered queue management for hospitals, banks, government offices & hotels. Book tokens, track live queues, and get SMS alerts \u2014 all from your phone."',
  'children:"Smart queue management for healthcare, banking, government, travel, retail, and every high-traffic service. Book tokens and track live queues from your phone."',
  "home hero description"
);
replaceOnce('{value:"130+",label:"Hospitals Listed"}', '{value:"21",label:"Service Sections"}', "home service count");
replaceOnce(
  'children:"From hospitals to hotels \u2014 manage tokens and reduce waiting time across all sectors"',
  'children:"From healthcare to digital support, manage tokens and reduce waiting time across all sectors"',
  "home services description"
);
replaceOnce(
  'desc:"Select hospital, bank, RTO, or hotel from your city"',
  'desc:"Select a service section and queue location from your city"',
  "home choose service description"
);

fs.writeFileSync(bundlePath, bundle);
console.log("Updated compiled SQMS bundle.");
