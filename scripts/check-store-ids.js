// Stops the Microsoft Store build until the Partner Center details are in package.json.
const appx = require('../package.json').build.appx;
const missing = ['identityName', 'publisher', 'publisherDisplayName'].filter((k) => String(appx[k]).includes('PASTE_'));
if (missing.length) {
  console.log('Microsoft Store details not filled in yet (' + missing.join(', ') + '). See docs/MICROSOFT-STORE.md, step 3.');
  process.exit(78);
}
