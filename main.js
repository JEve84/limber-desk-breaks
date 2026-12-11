// Limber desk breaks: the desktop shell for Windows (installer and Microsoft Store) and macOS.
// The app itself is app/index.html; this file adds the tray or menu bar item,
// notifications, mini mode and starting at login.
const { app, BrowserWindow, Tray, Menu, Notification, nativeImage, ipcMain, screen, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');

const isMac = process.platform === 'darwin';
const isStore = !!process.windowsStore; // installed from the Microsoft Store
const PAGE = path.join(__dirname, 'app', 'index.html');

let win = null, tray = null, quitting = false, iconImg = null;
let trayState = { title: '', tip: 'Limber', paused: false };

if (!app.requestSingleInstanceLock()) app.quit();
app.setName('Limber');
if (process.platform === 'win32' && !isStore) app.setAppUserModelId('app.limber.deskbreaks');

function showWin() {
  if (!win) return;
  if (win.isMinimized()) win.restore();
  win.show(); win.focus();
  if (isMac) app.focus({ steal: true });
}
function send(action) { if (win) win.webContents.send('limber-action', action); }

// Start at login. The Store version uses a Windows startup task instead,
// which people turn on or off in Windows Settings > Apps > Startup.
const loginSupported = !isStore;
const openAtLogin = () => loginSupported && app.getLoginItemSettings().openAtLogin;
function setOpenAtLogin(on) {
  if (!loginSupported) return;
  try { app.setLoginItemSettings(isMac ? { openAtLogin: on } : { openAtLogin: on, args: ['--hidden'] }); } catch (e) {}
}
const loginLabel = isMac ? 'Open at login' : 'Start with Windows';

function trayMenu() {
  const items = [
    { label: trayState.tip || 'Limber', enabled: false },
    { type: 'separator' },
    { label: 'Show Limber', click: showWin },
    { label: 'Break now', click: () => { send('now'); showWin(); } },
    { label: 'Snooze 10 minutes', click: () => send('snooze') },
    { label: trayState.paused ? 'Resume reminders' : 'Pause reminders', click: () => send('pause') },
    { type: 'separator' }
  ];
  if (loginSupported) items.push({ label: loginLabel, type: 'checkbox', checked: openAtLogin(), click: (i) => { setOpenAtLogin(i.checked); appMenu(); } });
  items.push({ label: 'Buy me a coffee on Ko-fi…', click: () => openOutside('https://ko-fi.com/jthenerd') });
  items.push({ label: 'Quit Limber', click: () => { quitting = true; app.quit(); } });
  return Menu.buildFromTemplate(items);
}
function refreshTray() {
  if (!tray) return;
  if (isMac) tray.setTitle(trayState.title ? ' ' + trayState.title : '', { fontType: 'monospacedDigit' });
  tray.setToolTip('Limber: ' + (trayState.tip || 'desk breaks'));
  tray.setContextMenu(trayMenu());
}

function appMenu() {
  if (!isMac) return;
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'Limber', submenu: [
      { role: 'about' }, { type: 'separator' },
      { label: 'Open at login', type: 'checkbox', checked: openAtLogin(), click: (i) => { setOpenAtLogin(i.checked); refreshTray(); } },
      { type: 'separator' }, { role: 'hide' }, { role: 'hideOthers' }, { role: 'unhide' }, { type: 'separator' },
      { label: 'Quit Limber', accelerator: 'Cmd+Q', click: () => { quitting = true; app.quit(); } }
    ] },
    { role: 'editMenu' },
    { label: 'Break', submenu: [
      { label: 'Break now', accelerator: 'Cmd+B', click: () => { send('now'); showWin(); } },
      { label: 'Snooze 10 minutes', click: () => send('snooze') },
      { label: 'Pause or resume reminders', accelerator: 'Cmd+P', click: () => send('pause') }
    ] },
    { role: 'windowMenu' }
  ]));
}

function openOutside(url) { if (/^https:\/\//.test(url)) shell.openExternal(url); }

function createWindow() {
  const hidden = process.argv.includes('--hidden');
  win = new BrowserWindow({
    width: 1000, height: 760, minWidth: 340, minHeight: 380,
    title: 'Limber', backgroundColor: '#ffd23f', show: false, autoHideMenuBar: true,
    icon: isMac ? undefined : path.join(__dirname, 'build', 'icon-win.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, backgroundThrottling: false, spellcheck: false }
  });
  if (!isMac) win.setMenu(null);
  win.loadFile(PAGE);
  win.once('ready-to-show', () => { if (!hidden) win.show(); });
  // Links (such as Ko-fi) open in the person's own browser, never inside Limber.
  win.webContents.setWindowOpenHandler(({ url }) => { openOutside(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); openOutside(url); } });
  win.on('close', (e) => { if (!quitting) { e.preventDefault(); win.hide(); } });
}

app.whenReady().then(() => {
  // No spell check, so Limber never downloads dictionaries: it stays fully offline.
  try { session.defaultSession.setSpellCheckerEnabled(false); if (!isMac) session.defaultSession.setSpellCheckerLanguages([]); } catch (e) {}
  appMenu();
  createWindow();
  let ti;
  if (isMac) { ti = nativeImage.createFromPath(path.join(__dirname, 'build', 'tray.png')); ti.setTemplateImage(true); }
  else ti = nativeImage.createFromPath(path.join(__dirname, 'build', 'icon-win.png')).resize({ width: 16, height: 16 });
  tray = new Tray(ti);
  if (!isMac) tray.on('click', showWin);
  refreshTray();
  // Start at login by default, the first time Limber runs.
  const flag = path.join(app.getPath('userData'), '.first-run-done');
  if (!fs.existsSync(flag)) { setOpenAtLogin(true); try { fs.writeFileSync(flag, '1'); } catch (e) {} appMenu(); refreshTray(); }
});

app.on('second-instance', showWin);
app.on('activate', showWin);
app.on('before-quit', () => { quitting = true; });
app.on('window-all-closed', () => { /* keep running in the tray or menu bar */ });

ipcMain.on('limber-show', showWin);
ipcMain.on('limber-notify', (_e, body) => {
  if (!Notification.isSupported()) return;
  const n = new Notification({ title: 'Limber', body: String(body).slice(0, 300), icon: (!isMac && iconImg) || undefined });
  n.on('click', showWin);
  n.show();
});
ipcMain.on('limber-tray', (_e, s) => { trayState = { title: String(s.title || ''), tip: String(s.tip || ''), paused: !!s.paused }; refreshTray(); });
ipcMain.on('limber-icon', (_e, dataUrl) => {
  if (isMac) return; // the Mac app bundle already has its icon
  try {
    iconImg = nativeImage.createFromDataURL(dataUrl);
    if (win) win.setIcon(iconImg);
    if (tray) tray.setImage(iconImg.resize({ width: 16, height: 16 }));
  } catch (e) {}
});
ipcMain.on('limber-place', (_e, mini) => {
  if (!win) return;
  const wa = screen.getDisplayMatching(win.getBounds()).workArea;
  const w = mini ? 370 : 1000, h = mini ? 470 : 760;
  const x = mini ? wa.x + wa.width - w - 16 : wa.x + Math.round((wa.width - w) / 2);
  const y = mini ? wa.y + wa.height - h - 16 : wa.y + Math.round((wa.height - h) / 2);
  win.setBounds({ x, y, width: w, height: h }, isMac);
});
