import { dialog as d, app as t, BrowserWindow as r, ipcMain as f } from "electron";
import { fileURLToPath as R } from "node:url";
import n from "node:path";
const v = async () => {
  const e = await d.showOpenDialog({
    properties: ["openFile"]
  });
  if (console.log(e), !e.canceled)
    return e.filePaths[0];
}, l = n.dirname(R(import.meta.url));
process.env.APP_ROOT = n.join(l, "..");
const i = process.env.VITE_DEV_SERVER_URL, P = n.join(process.env.APP_ROOT, "dist-electron"), c = n.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = i ? n.join(process.env.APP_ROOT, "public") : c;
let o;
const w = {
  "pdf-to-word": async (e, s) => {
    const p = await v();
    console.log(`Converting PDF at: ${s}`, p), e.reply("conversion-result", "Conversion successful!");
  },
  "conversion-result": (e, s) => {
    console.log(`Conversion Result: ${s}`);
  }
};
function a() {
  o = new r({
    icon: n.join(process.env.VITE_PUBLIC, "electron-vite.svg"),
    webPreferences: {
      nodeIntegration: !1,
      // 禁用 Node.js 集成
      contextIsolation: !0,
      // 启用上下文隔离
      preload: n.join(l, "preload.mjs")
    }
  }), o.webContents.on("did-finish-load", () => {
    o == null || o.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  }), Object.entries(w).forEach(([e, s]) => {
    f.on(e, s);
  }), i ? o.loadURL(i) : o.loadFile(n.join(c, "index.html"));
}
t.on("window-all-closed", () => {
  process.platform !== "darwin" && (t.quit(), o = null);
});
t.on("activate", () => {
  r.getAllWindows().length === 0 && a();
});
t.whenReady().then(a);
export {
  P as MAIN_DIST,
  c as RENDERER_DIST,
  i as VITE_DEV_SERVER_URL
};
