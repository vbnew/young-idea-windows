// src/ipc.d.ts
export type IpcChannels = 'pdf-to-word' | 'conversion-result';

export interface IpcMainHandlers {
  'pdf-to-word': (event: Electron.IpcMainEvent, pdfPath: string) => void;
  'conversion-result': (event: Electron.IpcMainEvent, result: string) => void;
}

export interface IpcRendererHandlers {
  sendMessage: <T>(channel: IpcChannels, data: T) => void;
  receiveMessage: <T>(channel: IpcChannels, callback: (data: T) => void) => void;
}



declare global {
  interface Window {
    ipcRenderer: {
      sendMessage: <T>(channel: string, data: T) => void;
      receiveMessage: <T>(channel: string, callback: (data: T) => void) => void;
    };
  }
}