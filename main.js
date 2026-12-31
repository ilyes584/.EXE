const { app, BrowserWindow, dialog } = require("electron");
const path = require("path");
const gameServer = require("./server");
let mainWindow;
async function createWindow(port) {
  mainWindow = new BrowserWindow({
    width: 1180,
    height: 850,
    minWidth: 760,
    minHeight: 620,
    show: false,
    title: "SOCIAL QUIZ — Organisateur",
    backgroundColor: "#f3f5fb",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  mainWindow.once("ready-to-show", () => mainWindow.show());
  mainWindow.on("closed", () => { mainWindow = null; });
  await mainWindow.loadURL("http://127.0.0.1:" + port + "/organizer.html");
}
app.whenReady().then(async () => {
  try {
    const address = await gameServer.start();
    await createWindow(address.port);
    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow(address.port).catch(error => dialog.showErrorBox("SOCIAL QUIZ", error.message));
    });
  } catch (error) {
    dialog.showErrorBox("SOCIAL QUIZ — Erreur de démarrage", "L'application n'a pas pu démarrer son serveur local. Redémarre l'ordinateur puis réessaie.\n\nDétail : " + error.message);
    app.quit();
  }
});
app.on("before-quit", () => { gameServer.stop(); });
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
