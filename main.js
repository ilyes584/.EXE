const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("path");
function createWindow() {
  const win = new BrowserWindow({width:1180,height:800,minWidth:850,minHeight:600,title:"SOCIAL QUIZ — Organisateur",backgroundColor:"#f6f7ff",webPreferences:{preload:path.join(__dirname,"preload.js"),contextIsolation:true,nodeIntegration:false}});
  win.loadFile("index.html");
}
ipcMain.handle("open-game",async(_event,url)=>{
  try { const parsed=new URL(url); if(!["https:","http:"].includes(parsed.protocol)) return {ok:false,error:"Adresse invalide."}; await shell.openExternal(parsed.toString()); return {ok:true}; }
  catch { return {ok:false,error:"Entre une adresse web valide, par exemple https://mon-jeu.onrender.com."}; }
});
app.whenReady().then(()=>{createWindow();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit();});
