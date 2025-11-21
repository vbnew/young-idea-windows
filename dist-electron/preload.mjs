"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("ipcRenderer", {
  on(...args) {
    const [channel, listener] = args;
    return electron.ipcRenderer.on(channel, (event, ...args2) => listener(event, ...args2));
  },
  off(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.off(channel, ...omit);
  },
  send(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.send(channel, ...omit);
  },
  invoke(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.invoke(channel, ...omit);
  },
  sendMessage: (channel, data) => {
    electron.ipcRenderer.send(channel, data);
  },
  receiveMessage: (channel, callback) => {
    electron.ipcRenderer.on(channel, (event, data) => callback(data));
  }
  // You can expose other APTs you need here.
  // ...
});
console.log("preload loaded");
