const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('lifeFlow', {
  tasks: {
    add: (task) => ipcRenderer.invoke('tasks:add', task),
    list: () => ipcRenderer.invoke('tasks:list'),
  },
})
