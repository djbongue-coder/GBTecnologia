import { contextBridge, ipcRenderer } from 'electron';
import { enable } from '@electron/remote/main';

// Expor APIs seguras para o renderer
export const api = {
  // Exemplo: Obter informações do aplicativo
  getAppInfo: () => ipcRenderer.invoke('get-app-info'),

  // Exemplo: Verificar atualizações
  checkForUpdates: () => ipcRenderer.invoke('check-for-updates'),

  // Exemplo: Notificar o main process
  notify: (channel: string, ...args: any[]) => {
    ipcRenderer.send(channel, ...args);
  },

  // Exemplo: Escutar eventos
  on: (channel: string, callback: (...args: any[]) => void) => {
    ipcRenderer.on(channel, (_, ...args) => callback(...args));
  },
};

// Habilitar o Electron Remote
enable(webPreferences: any);

// Injetar a API no window
declare global {
  interface Window {
    electronAPI: typeof api;
  }
}

window.electronAPI = api;
