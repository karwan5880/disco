# disco

Fullscreen RGB disco lights synced to whatever is playing.

## Desktop app (Windows, recommended)

Reads system audio directly (WASAPI loopback). No share picker, no "Stop sharing" bar.

    npm install
    npm start

F = toggle fullscreen, Esc = quit.

## Browser

Open `index.html` in Chrome, click "Sync to system audio", share a tab or the screen with audio.
Chrome shows a "Stop sharing" bar while capturing; the desktop app avoids it.
