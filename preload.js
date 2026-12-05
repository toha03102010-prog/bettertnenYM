const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('betterDesktop', {
  isDesktop: true,
  openExternal: (url) => ipcRenderer.invoke('open-external', url)
});
