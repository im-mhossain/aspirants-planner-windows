const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

app.setAppUserModelId('com.miaraz.aspirantsplanner'); // needed for Windows notifications (Pomodoro etc.)

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  let win;

  app.on('second-instance', () => {
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });

  function createWindow() {
    Menu.setApplicationMenu(null);
    win = new BrowserWindow({
      width: 1280,
      height: 820,
      minWidth: 420,
      minHeight: 600,
      title: "Aspirant's Planner",
      icon: path.join(__dirname, 'build', 'icon.png'),
      backgroundColor: '#ffffff',
      autoHideMenuBar: true,
      webPreferences: {
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        backgroundThrottling: false // keep Pomodoro / focus timers accurate when minimized
      }
    });

    win.loadFile(path.join(__dirname, 'app', 'index.html'));

    // External links (Telegram, Facebook, job sites...) open in the default browser
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https?:/i.test(url)) shell.openExternal(url);
      return { action: 'deny' };
    });
    win.webContents.on('will-navigate', (e, url) => {
      if (!url.startsWith('file://')) {
        e.preventDefault();
        if (/^https?:/i.test(url)) shell.openExternal(url);
      }
    });

    // F12 = DevTools, F11 = fullscreen
    win.webContents.on('before-input-event', (_e, input) => {
      if (input.type !== 'keyDown') return;
      if (input.key === 'F12') win.webContents.toggleDevTools();
      if (input.key === 'F11') win.setFullScreen(!win.isFullScreen());
    });

    win.on('closed', () => { win = null; });
  }

  app.whenReady().then(() => {
    createWindow();
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });

  app.on('window-all-closed', () => app.quit());
}
