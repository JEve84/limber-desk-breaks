const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('deskBridge', {
  notify: (body) => ipcRenderer.send('limber-notify', body),
  show: () => ipcRenderer.send('limber-show'),
  tray: (s) => ipcRenderer.send('limber-tray', s),
  place: (mini) => ipcRenderer.send('limber-place', !!mini),
  setIcon: (dataUrl) => ipcRenderer.send('limber-icon', dataUrl),
  onAction: (cb) => ipcRenderer.on('limber-action', (_e, a) => cb(a))
});
