const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const repositoryBase = '/Smart-Queue-Management-Systems'
const bundlePath = path.join(root, 'assets', 'index-doubt7bc.js')
const pages = [
  'index.html',
  'login/index.html',
  'register/index.html',
  'dashboard/index.html',
  'branches/index.html',
  'live-queue/index.html',
  'admin/index.html',
  'admin/branches/index.html',
  'admin/queue/index.html',
  'admin/analytics/index.html'
]

function replaceOnce(source, search, replacement, label) {
  const count = source.split(search).length - 1

  if (count !== 1) {
    throw new Error(`${label}: expected one match, found ${count}`)
  }

  return source.replace(search, replacement)
}

let bundle = fs.readFileSync(bundlePath, 'utf8')
let bundleChanged = false
const routerStart = 'function fZ(){return h.jsx(ZR,{children:'
const routerWithBase = `function fZ(){return h.jsx(ZR,{basename:"${repositoryBase}",children:`

if (!bundle.includes(routerWithBase)) {
  bundle = replaceOnce(bundle, routerStart, routerWithBase, 'router basename')
  bundleChanged = true
}

if (!bundle.includes(`${repositoryBase}/assets/logo.png`)) {
  bundle = bundle.replaceAll('/assets/logo.png', `${repositoryBase}/assets/logo.png`)
  bundleChanged = true
}

if (bundleChanged) {
  fs.writeFileSync(bundlePath, bundle)
}

for (const page of pages) {
  const pagePath = path.join(root, page)
  const source = fs.readFileSync(pagePath, 'utf8')
  const updated = source
    .replace(
      /(?:\/Smart-Queue-Management-Systems)*\/assets\/local-auth\.js/g,
      `${repositoryBase}/assets/local-auth.js`
    )
    .replaceAll('/assets/index-DouBT7bC.js', '/assets/index-doubt7bc.js')
    .replaceAll('/assets/index-aDjpecQ0.css', '/assets/index-adjpecq0.css')

  if (updated !== source) {
    fs.writeFileSync(pagePath, updated)
  }
}

console.log('Prepared compiled export for GitHub Pages.')
