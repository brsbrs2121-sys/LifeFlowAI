const path = require('node:path')
const { app, BrowserWindow, ipcMain } = require('electron')
const {
  addTask,
  closeDatabase,
  initializeDatabase,
  listTasks,
} = require('./database.cjs')

const isPreview = process.argv.includes('--preview')

function isTrustedSender(url) {
  if (app.isPackaged || isPreview) return url.startsWith('file://')

  try {
    const senderUrl = new URL(url)
    return senderUrl.hostname === 'localhost' && senderUrl.port === '5173'
  } catch {
    return false
  }
}

function registerIpcHandlers() {
  ipcMain.handle('tasks:add', (event, task) => {
    if (!isTrustedSender(event.senderFrame?.url ?? '')) {
      throw new Error('Güvenilmeyen IPC isteği reddedildi.')
    }

    return addTask(task)
  })

  ipcMain.handle('tasks:list', (event) => {
    if (!isTrustedSender(event.senderFrame?.url ?? '')) {
      throw new Error('Güvenilmeyen IPC isteği reddedildi.')
    }

    return listTasks()
  })
}

function createMainWindow() {
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 720,
    minHeight: 560,
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      preload: path.join(__dirname, 'preload.cjs'),
    },
  })

  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  mainWindow.once('ready-to-show', () => mainWindow.show())

  if (app.isPackaged || isPreview) {
    mainWindow.loadFile(path.join(__dirname, '..', 'dist', 'index.html'))
  } else {
    mainWindow.loadURL('http://localhost:5173')
  }
}

app.whenReady().then(() => {
  initializeDatabase(app.getPath('userData'))
  registerIpcHandlers()
  createMainWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow()
  })
})

app.on('will-quit', closeDatabase)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
