import { app, BrowserWindow, Menu, shell, globalShortcut, Tray, ipcMain } from "electron";
import isDev from "electron-is-dev";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let win;
let tray;

function createWindow() {
  console.log("isDev", isDev, __dirname);
  Menu.setApplicationMenu(null);

  win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true, // hides menu bar
    frame: false, // set to false if you want TOTAL frameless UI
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  // DEV : load Vite server
  if (!app.isPackaged) {
    win.loadURL("http://localhost:5173");
    win.webContents.openDevTools();
    return;
  }

  // const indexPath = path.join(process.resourcesPath, "app.asar", "renderer", "dist", "index.html");
  const indexPath = path.join(__dirname, "../renderer/dist/index.html");

  win.loadFile(indexPath);
  win.on("close", (event) => {
    if (!app.isQuiting) {
      event.preventDefault();
      win.hide();
    }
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
