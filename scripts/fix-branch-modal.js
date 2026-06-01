const fs = require("fs");
const path = require("path");

const bundlePath = path.join(__dirname, "..", "assets", "index-doubt7bc.js");
let bundle = fs.readFileSync(bundlePath, "utf8");

const original = 'onClick:()=>{p(),o(null),i(!0)},className:"btn-primary flex items-center gap-2"';
const replacement = 'onClick:()=>{o(null),i(!0)},className:"btn-primary flex items-center gap-2"';

if (bundle.includes(replacement)) {
  console.log("Branch modal click fix is already present.");
  process.exit(0);
}

const count = bundle.split(original).length - 1;
if (count !== 1) {
  throw new Error(`branch modal click fix: expected one match, found ${count}`);
}

bundle = bundle.replace(original, replacement);
fs.writeFileSync(bundlePath, bundle);
console.log("Fixed branch modal click handler.");
