import { dialog, app, BrowserWindow, ipcMain } from "electron";
import { fileURLToPath } from "node:url";
import path from "node:path";
const openFileDialog = async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openFile"]
  });
  console.log(result);
  if (!result.canceled) {
    return result.filePaths[0];
  }
};
const __dirname$1 = path.dirname(fileURLToPath(import.meta.url));
process.env.APP_ROOT = path.join(__dirname$1, "..");
const VITE_DEV_SERVER_URL = process.env["VITE_DEV_SERVER_URL"];
const MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
const RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, "public") : RENDERER_DIST;
let win;
const ipcMainHandlers = {
  "pdf-to-word": async (event, pdfPath) => {
    const path2 = await openFileDialog();
    console.log(`Converting PDF at: ${pdfPath}`, path2);
    event.reply("conversion-result", "Conversion successful!");
  },
  "conversion-result": (event, result) => {
    console.log(`Conversion Result: ${result}`);
  }
};
function createWindow() {
  win = new BrowserWindow({
    icon: path.join(process.env.VITE_PUBLIC, "electron-vite.svg"),
    webPreferences: {
      nodeIntegration: false,
      // 禁用 Node.js 集成
      contextIsolation: true,
      // 启用上下文隔离
      preload: path.join(__dirname$1, "preload.mjs")
    }
  });
  win.webContents.on("did-finish-load", () => {
    win == null ? void 0 : win.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  });
  Object.entries(ipcMainHandlers).forEach(([channel, handler]) => {
    ipcMain.on(channel, handler);
  });
  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
  } else {
    win.loadFile(path.join(RENDERER_DIST, "index.html"));
  }
}
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
    win = null;
  }
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
app.whenReady().then(createWindow);
export {
  MAIN_DIST,
  RENDERER_DIST,
  VITE_DEV_SERVER_URL
};
