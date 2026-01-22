const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    getItems: () => ipcRenderer.invoke('get-items'),
    createItem: (data) => ipcRenderer.invoke('create-item', data),
    updateItem: (data) => ipcRenderer.invoke('update-item', data),
    deleteItem: (id) => ipcRenderer.invoke('delete-item', id),
    getDepts: () => ipcRenderer.invoke('get-depts'),
    createDept: (data) => ipcRenderer.invoke('create-dept', data),
    updateDept: (data) => ipcRenderer.invoke('update-dept', data),
    deleteDept: (id) => ipcRenderer.invoke('delete-dept', id),
});
