const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("organizer",{openGame:(url)=>ipcRenderer.invoke("open-game",url)});
