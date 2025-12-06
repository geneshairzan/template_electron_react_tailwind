# **Electron + React + Vite + Tailwind Starter**

A modern desktop starter template built with:

- **Electron 31**
- **React + Vite**
- **Tailwind CSS v4**
- **Electron Builder (installer support)**

---

## **📦 1. Setup**

Install all dependencies for both Electron and Renderer:

```sh
npm run setup
```

This will install:

- root dependencies (Electron, Builder, etc.)
- renderer dependencies (React, Vite, Tailwind)

---

## **📂 2. Project Structure**

```
.
├── assets/          # Application icons, images, resources
├── electron/        # Electron main process (desktop app logic)
│   ├── main.js      # Main Electron file
│   └── preload.js   # Preload for secure IPC
├── renderer/        # React + Vite frontend
│   ├── src/
│   ├── index.html
│   └── package.json
├── package.json     # Root package.json for Electron
└── README.md
```

### **Directory Purposes**

- **assets/**
  Icons or other static resources.

- **electron/**
  The **desktop app core** (window creation, tray, shortcuts, menus, etc).

- **renderer/**
  The **React UI** built using **Vite + Tailwind CSS**.

---

## **🚀 3. Running Development Mode**

Start both Electron and Vite automatically:

```sh
npm run dev
```

This will:

- start Vite dev server
- start Electron
- load renderer from `http://localhost:5173`

---

## **📦 4. Build Production App**

Build the desktop application installer:

```sh
npm run build
```

Output will be inside:

```
dist/
  └── win-unpacked/
  └── Setup.exe   (installer)
```

---

## **🎨 Icons**

Place your app icons in:

```
assets/icon.png
assets/icon.ico
```

Electron Builder automatically uses them when building.

---

## **🛠 Technologies Used**

- **React 18**
- **Vite**
- **Tailwind CSS v4**
- **Electron**
- **Electron Builder**
- **ES Modules**
