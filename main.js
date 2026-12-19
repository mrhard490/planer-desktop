/* Мой планер — отдельная программа для Mac и Windows.
   Она открывает планер из интернета в собственном окне, как обычное приложение. */
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

const URL = 'https://mrhard490.github.io/';

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 420,
    minHeight: 520,
    title: 'Мой планер',
    icon: path.join(__dirname, 'build', 'icon.png'),
    backgroundColor: '#0f1022',
    autoHideMenuBar: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: true,
    },
  });

  win.loadURL(URL);

  // ссылки на другие сайты открывать в браузере, а не внутри программы
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') && !url.startsWith('https://mrhard490.github.io')) shell.openExternal(url);
    return { action: 'deny' };
  });

  // перезагрузка по Cmd/Ctrl+R — как в браузере
  win.webContents.on('before-input-event', (event, input) => {
    if ((input.meta || input.control) && input.key.toLowerCase() === 'r') {
      win.webContents.reload();
      event.preventDefault();
    }
  });
}

// простое меню: только нужное
const template = [
  ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
  { role: 'fileMenu' },
  { role: 'editMenu' },
  { role: 'viewMenu' },
  { role: 'windowMenu' },
];

app.whenReady().then(() => {
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
