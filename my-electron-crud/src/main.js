import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import fs from 'node:fs';
import started from 'electron-squirrel-startup';

if (started) {
  app.quit();
}

// Data persistence logic
// Data persistence logic
const DATA_PATH = path.join(app.getPath('userData'), 'data.json');
const DEPT_PATH = path.join(app.getPath('userData'), 'departments.json');

// Ensure data file exists
const initializeData = () => {
  if (!fs.existsSync(DATA_PATH)) {
    let initialData = [
      { id: 1, userId: "USR-2001", firstName: "Alex", lastName: "Thompson", email: "alex.t@example.com", mobile: "+1 555-0101", role: "Admin", department: "Engineering", manager: "Board", status: "Active", joined: "2024-01-15", createdAt: "2024-01-15 08:30 AM", avatar: "AT", name: "Alex Thompson" },
      { id: 2, userId: "USR-2002", firstName: "Sarah", lastName: "Chen", email: "sarah.c@techcorp.io", mobile: "+1 555-0102", role: "HR", department: "People Operations", manager: "Alex Thompson", status: "Active", joined: "2024-01-20", createdAt: "2024-01-20 09:15 AM", avatar: "SC", name: "Sarah Chen" }
    ];
    fs.writeFileSync(DATA_PATH, JSON.stringify(initialData, null, 2));
  }
};

const initializeDeptData = () => {
  if (!fs.existsSync(DEPT_PATH)) {
    const initialDepts = [
      { id: 1, deptId: "DEPT-01", name: "Engineering", head: "Alex Thompson", employees: 12, status: "Active", created: "2023-01-10" },
      { id: 2, deptId: "DEPT-02", name: "Marketing", head: "Emily Watson", employees: 8, status: "Active", created: "2023-02-15" },
      { id: 3, deptId: "DEPT-03", name: "Design", head: "Michael Rodriguez", employees: 5, status: "Active", created: "2023-03-01" },
      { id: 4, deptId: "DEPT-04", name: "People Operations", head: "Sarah Chen", employees: 4, status: "Active", created: "2023-01-20" },
      { id: 5, deptId: "DEPT-05", name: "Sales", head: "Lucas Martinez", employees: 15, status: "Active", created: "2023-04-12" },
      { id: 6, deptId: "DEPT-06", name: "Customer Success", head: "Robert Wilson", employees: 10, status: "Inactive", created: "2023-05-18" },
    ];
    fs.writeFileSync(DEPT_PATH, JSON.stringify(initialDepts, null, 2));
  }
};

const readData = (filePath) => {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
};

const writeData = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
  }
};

// CRUD Handlers for Items (Employees)
ipcMain.handle('get-items', async () => {
  return readData(DATA_PATH);
});

ipcMain.handle('create-item', async (event, newItem) => {
  const data = readData(DATA_PATH);
  const itemWithId = {
    ...newItem,
    id: data.length > 0 ? Math.max(...data.map(i => i.id)) + 1 : 1
  };
  data.push(itemWithId);
  writeData(DATA_PATH, data);
  return itemWithId;
});

ipcMain.handle('update-item', async (event, updatedItem) => {
  const data = readData(DATA_PATH);
  const index = data.findIndex(i => i.id === updatedItem.id);
  if (index !== -1) {
    data[index] = updatedItem;
    writeData(DATA_PATH, data);
    return updatedItem;
  }
  throw new Error('Item not found');
});

ipcMain.handle('delete-item', async (event, id) => {
  let data = readData(DATA_PATH);
  data = data.filter(i => i.id !== id);
  writeData(DATA_PATH, data);
  return true;
});

// CRUD Handlers for Departments
ipcMain.handle('get-depts', async () => {
  return readData(DEPT_PATH);
});

ipcMain.handle('create-dept', async (event, newDept) => {
  const data = readData(DEPT_PATH);
  const deptWithId = {
    ...newDept,
    id: data.length > 0 ? Math.max(...data.map(i => i.id)) + 1 : 1
  };
  data.push(deptWithId);
  writeData(DEPT_PATH, data);
  return deptWithId;
});

ipcMain.handle('update-dept', async (event, updatedDept) => {
  const data = readData(DEPT_PATH);
  const index = data.findIndex(i => i.id === updatedDept.id);
  if (index !== -1) {
    data[index] = updatedDept;
    writeData(DEPT_PATH, data);
    return updatedDept;
  }
  throw new Error('Department not found');
});

ipcMain.handle('delete-dept', async (event, id) => {
  let data = readData(DEPT_PATH);
  data = data.filter(i => i.id !== id);
  writeData(DEPT_PATH, data);
  return true;
});

const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    title: 'Electron React CRUD',
    // backgroundColor: '#1a1a1a',
  });

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
  }

  // mainWindow.webContents.openDevTools();
};

app.whenReady().then(() => {
  initializeData();
  initializeDeptData();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
