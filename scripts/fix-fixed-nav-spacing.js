const fs = require("fs");
const path = require("path");

const bundlePath = path.join(__dirname, "..", "assets", "index-doubt7bc.js");
let bundle = fs.readFileSync(bundlePath, "utf8");

function patchComponent(startMarker, endMarker, originalClass) {
  const start = bundle.indexOf(startMarker);
  const end = bundle.indexOf(endMarker, start);

  if (start === -1 || end === -1) {
    throw new Error(`Could not find component range for ${startMarker}`);
  }

  const segment = bundle.slice(start, end);
  const malformedClass = originalClass + " pt-24";
  const updatedClass = originalClass.slice(0, -1) + ' pt-24"';

  if (segment.includes(updatedClass)) {
    return false;
  }

  if (segment.includes(malformedClass)) {
    bundle = bundle.slice(0, start) + segment.replace(malformedClass, updatedClass) + bundle.slice(end);
    return true;
  }

  const count = segment.split(originalClass).length - 1;
  if (count !== 1) {
    throw new Error(`${startMarker}: expected one layout class, found ${count}`);
  }

  bundle = bundle.slice(0, start) + segment.replace(originalClass, updatedClass) + bundle.slice(end);
  return true;
}

const changes = [
  patchComponent('mL=()=>', '},SQMS_SECTIONS=', 'className:"min-h-screen px-6 py-8 max-w-6xl mx-auto"'),
  patchComponent('oZ=()=>', '},sZ=()=>', 'className:"min-h-screen px-6 py-8 max-w-7xl mx-auto"'),
  patchComponent('sZ=()=>', '},CO={', 'className:"min-h-screen px-6 py-8 max-w-6xl mx-auto"'),
  patchComponent('cZ=()=>', '};function fZ()', 'className:"min-h-screen px-6 py-8 max-w-7xl mx-auto"')
];

if (changes.some(Boolean)) {
  fs.writeFileSync(bundlePath, bundle);
  console.log("Added fixed-nav spacing to dashboard and admin pages.");
} else {
  console.log("Fixed-nav spacing is already present.");
}
