import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import { enable } from '@electron/remote/main';
import { autoUpdater } from 'electron-updater';

// Variáveis globais
let mainWindow: BrowserWindow | null = null;

// Função para criar a janela principal
const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: 'GB Tecnologia - Gestão Escolar',
    icon: path.join(__dirname, '../../public/icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      preload: path.join(__dirname, '../preload/preload.js'),
    },
  });

  // Habilitar o Electron Remote para o renderer
  if (mainWindow) {
    enable(mainWindow.webContents);
  }

  // Carregar o aplicativo
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../../dist/renderer/index.html'));
  }

  // Fechar a janela quando o aplicativo for fechado
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
};

// Configurar o auto-updater
const setupAutoUpdater = () => {
  autoUpdater.checkForUpdatesAndNotify();

  // Eventos do auto-updater
  autoUpdater.on('update-available', () => {
    console.log('Atualização disponível');
  });

  autoUpdater.on('update-downloaded', () => {
    console.log('Atualização baixada');
    autoUpdater.quitAndInstall();
  });

  autoUpdater.on('error', (error) => {
    console.error('Erro no auto-updater:', error);
  });
};

// IPC Handlers
const setupIPCHandlers = () => {
  // Exemplo: Obter informações do aplicativo
  ipcMain.handle('get-app-info', () => ({
    name: app.getName(),
    version: app.getVersion(),
  }));

  // Exemplo: Verificar atualizações
  ipcMain.handle('check-for-updates', () => {
    return autoUpdater.checkForUpdates();
  });
};

// Quando o Electron estiver pronto
app.whenReady().then(() => {
  createWindow();
  setupAutoUpdater();
  setupIPCHandlers();

  // MacOS: Recriar a janela quando o ícone do dock for clicado
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Fechar o aplicativo quando todas as janelas forem fechadas (exceto MacOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Sair quando o aplicativo for fechado
app.on('will-quit', () => {
  mainWindow = null;
});
