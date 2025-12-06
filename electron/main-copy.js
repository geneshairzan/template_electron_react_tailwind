import { app, BrowserWindow, Menu, shell, globalShortcut, Tray, ipcMain } from "electron";
import isDev from "electron-is-dev";
import { fileURLToPath } from "url";
import path, { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
let win;
let tray;

function createWindow() {
  console.log("isDev", isDev);
  Menu.setApplicationMenu(null);

  win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true, // hides menu bar
    frame: false, // set to false if you want TOTAL frameless UI
    webPreferences: {
      preload: path.join("./preload.js"),
    },
  });

  if (isDev) {
    console.log(`DEV MODE → loading built index.html at : ${(__dirname, "../renderer/dist/index.html")}`);

    // DEV MODE → load Vite dev server
    win.loadURL("http://localhost:5173");
    win.webContents.openDevTools();
  } else {
    // BUILD MODE → load built HTML
    console.log(`PROD MODE → loading built index.html at : ${(__dirname, "../renderer/dist/index.html")}`);
    win.loadFile(path.join(__dirname, "../renderer/dist/index.html"));
  }

  // win.loadURL("http://localhost:5173");

  // OPTIONAL: hide to tray instead of closing
  win.on("close", (event) => {
    event.preventDefault();
    win.hide();
  });
}

function createTray() {
  tray = new Tray(path.join(__dirname, "../assets/icon.png"));

  const menu = Menu.buildFromTemplate([
    {
      label: "Show",
      click: () => win.show(),
    },
    {
      label: "Hide",
      click: () => win.hide(),
    },
    { type: "separator" },
    {
      label: "Quit",
      click: () => {
        app.isQuiting = true;
        app.quit();
      },
    },
  ]);

  tray.setToolTip("My StreamDeck App");
  tray.setContextMenu(menu);

  // Single-click to toggle window
  tray.on("click", () => {
    if (win.isVisible()) win.hide();
    else win.show();
  });
}

ipcMain.handle("open-file", async () => {
  shell.openPath("D:\\match.png");
});

app.whenReady().then(() => {
  createWindow();
  createTray();

  globalShortcut.register("Control+H", () => {
    if (win.isVisible()) {
      win.hide();
    } else {
      win.show();
    }
  });
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});
