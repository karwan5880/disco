// Desktop app: grabs Windows system audio via WASAPI loopback.
// No share picker, no "Stop sharing" bar. Pattern from Electron docs (setDisplayMediaRequestHandler).
const { app, BrowserWindow, session, desktopCapturer } = require('electron');

app.whenReady().then(() => {
  session.defaultSession.setDisplayMediaRequestHandler((req, cb) => {
    desktopCapturer.getSources({ types: ['screen'] }).then(s => cb({ video: s[0], audio: 'loopback' }));
  }, { useSystemPicker: false });

  const win = new BrowserWindow({ fullscreen: true, backgroundColor: '#000', autoHideMenuBar: true });
  win.loadFile('index.html');
  win.webContents.on('console-message', (e) => { if (String(e.message).startsWith('disco:')) console.log(e.message); });
  if (process.env.DISCO_TEST) setTimeout(async () => { if (process.env.DISCO_SHOT) require('fs').writeFileSync(process.env.DISCO_SHOT, (await win.webContents.capturePage()).resize({ width: 800 }).toPNG()); app.quit(); }, +process.env.DISCO_TEST);
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'Escape') app.quit();
    if (i.type === 'keyDown' && i.key.toLowerCase() === 'f') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
});
app.on('window-all-closed', () => app.quit());
