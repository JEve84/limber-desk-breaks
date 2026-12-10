// Copies the Limber page (src/index.html) into app/ for the desktop builds,
// swapping the Google Fonts link for the fonts bundled in app/fonts,
// so the desktop app never needs the internet.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(root, 'src', 'index.html'), 'utf8');
const before = html;
html = html.replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*/g, '')
           .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2[^"]*">/g, '<link rel="stylesheet" href="fonts/fonts.css">');
if (html === before || /fonts\.googleapis\.com/.test(html)) {
  console.error('prepare.js: could not find the Google Fonts link to replace in src/index.html');
  process.exit(1);
}
fs.writeFileSync(path.join(root, 'app', 'index.html'), html);
const version = require(path.join(root, 'package.json')).version;
if (!html.includes('Limber version ' + version)) console.warn('prepare.js: note, the version shown in Settings does not say ' + version);
console.log('prepare.js: app/index.html ready (fonts bundled, version ' + version + ')');
