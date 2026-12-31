const { app, BrowserWindow, dialog } = require("electron");
const gameServer = require("./server");
let mainWindow;
async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1180, height: 850, minWidth: 760, minHeight: 620,
    title: "SOCIAL QUIZ — Organisateur",
    backgroundColor: "#fff5fb",
    webPreferences: {
      preload: require("path").join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  await mainWindow.loadURL("http://127.0.0.1:3000");
  mainWindow.on("closed", () => { mainWindow = null; });
}
app.whenReady().then(async () => {
  try {
    await gameServer.start();
    await createWindow();
    app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  } catch (error) {
    dialog.showErrorBox("SOCIAL QUIZ", "Impossible de démarrer le serveur local sur le port 3000. Ferme l'application qui utilise déjà ce port, puis réessaie.\n\n" + error.message);
    app.quit();
  }
});
app.on("before-quit", () => { gameServer.stop(); });
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
