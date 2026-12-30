const { app, BrowserWindow, session } = require('electron');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
function crearVentana() {
  const win = new BrowserWindow({
    width: 430, height: 850, autoHideMenuBar: true,
    backgroundColor: '#020617',
    webPreferences: { contextIsolation: true }
  });
  win.loadFile('earmix.html');
}
app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((wc, permiso, callback) => {
    callback(permiso === 'media');
  });
  crearVentana();
});
app.on('window-all-closed', () => app.quit());
