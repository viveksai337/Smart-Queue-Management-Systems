const fs = require("fs");
const path = require("path");

const bundlePath = path.join(__dirname, "..", "assets", "index-doubt7bc.js");
let bundle = fs.readFileSync(bundlePath, "utf8");

if (bundle.includes('getSlots:e=>Ae.get(`/queue/slots/${e}`)')) {
  console.log("Scheduling features are already present.");
  process.exit(0);
}

function replaceOnce(search, replacement, label) {
  const count = bundle.split(search).length - 1;
  if (count !== 1) {
    throw new Error(`${label}: expected one match, found ${count}`);
  }
  bundle = bundle.replace(search, replacement);
}

replaceOnce(
  'getPurposes:e=>Ae.get(`/queue/purposes/${e}`),callNext',
  'getPurposes:e=>Ae.get(`/queue/purposes/${e}`),getSlots:e=>Ae.get(`/queue/slots/${e}`),callNext',
  "queue slots client"
);

replaceOnce(
  '[j,E]=v.useState("");v.useEffect',
  '[j,E]=v.useState(""),[C,L]=v.useState([]),[M,H]=v.useState("");v.useEffect',
  "booking slot state"
);

replaceOnce(
  'P=async _=>{m(_),w(""),O("");try{const R=await Br.getPurposes(_.id);x(R.data.data),E(R.data.category_prefix)}catch{x(["General Service"]),E("GEN")}},k=async()=>{var _,R;if(!b){Re.error("Please select a purpose for your visit");return}if(!S.trim()){Re.error("Please enter your name");return}y(!0);try{const B=await Br.bookToken({branch_id:d.id,purpose:b,candidate_name:S.trim()});',
  'P=async _=>{m(_),w(""),O(""),H("");try{const[R,B]=await Promise.all([Br.getPurposes(_.id),Br.getSlots(_.id)]);x(R.data.data),L(B.data.data),E(R.data.category_prefix)}catch{x(["General Service"]),L([]),E("GEN")}},k=async()=>{var _,R;if(!b){Re.error("Please select a purpose for your visit");return}if(!M){Re.error("Please select a preferred time slot");return}if(!S.trim()){Re.error("Please enter your name");return}y(!0);try{const B=await Br.bookToken({branch_id:d.id,purpose:b,slot_time:M,candidate_name:S.trim()});',
  "booking request with slots"
);

replaceOnce(
  'h.jsxs("div",{className:"grid grid-cols-3 gap-2 mb-6",children:[',
  'h.jsxs("div",{className:"mb-4",children:[h.jsx("label",{className:"block text-sm font-semibold text-slate-300 mb-2",children:"🕐 Preferred Time Slot"}),h.jsxs("select",{value:M,onChange:_=>H(_.target.value),className:"input-field",children:[h.jsx("option",{value:"",className:"bg-slate-900",children:"-- Select Time Slot --"}),C.map(_=>h.jsx("option",{value:_.value,disabled:!_.available,className:"bg-slate-900",children:`${_.label} · ${_.available?`${_.remaining} available`:"Full"}`},_.value))]})]}),h.jsxs("div",{className:"grid grid-cols-3 gap-2 mb-6",children:[',
  "booking slot selector"
);

replaceOnce(
  'h.jsxs("div",{className:"flex items-center gap-2 text-dark-400 text-sm",children:[h.jsx(U1,{size:14}),h.jsx("span",{className:"font-mono text-xs",children:d.token_number})]})',
  'h.jsxs("div",{className:"flex items-center gap-2 text-dark-400 text-sm",children:[h.jsx(Jr,{size:14}),h.jsxs("span",{children:["Slot: ",d.slot_time||"Walk-in"]})]}),h.jsxs("div",{className:"flex items-center gap-2 text-dark-400 text-sm",children:[h.jsx(U1,{size:14}),h.jsx("span",{className:"font-mono text-xs",children:d.token_number})]})',
  "user dashboard slot display"
);

replaceOnce(
  'h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(Af,{className:"text-emerald-400",size:14}),h.jsx("span",{className:"text-slate-300 text-sm",children:A.purpose||"General Service"})]})',
  'h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(Af,{className:"text-emerald-400",size:14}),h.jsx("span",{className:"text-slate-300 text-sm",children:A.purpose||"General Service"})]}),h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx(Jr,{className:"text-amber-400",size:14}),h.jsxs("span",{className:"text-slate-300 text-sm",children:["Slot: ",A.slot_time||"Walk-in"]})]})',
  "admin serving slot display"
);

replaceOnce(
  'h.jsx("span",{className:"text-slate-600 text-[10px]",children:new Date(A.createdAt||A.created_at).toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})})',
  'h.jsx("span",{className:"text-slate-600 text-[10px]",children:new Date(A.createdAt||A.created_at).toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}),h.jsx("span",{className:"text-slate-700 text-[10px]",children:"•"}),h.jsxs("span",{className:"text-amber-400 text-[10px]",children:["Slot: ",A.slot_time||"Walk-in"]})',
  "admin waiting slot display"
);

fs.writeFileSync(bundlePath, bundle);
console.log("Added SQMS scheduling features.");
