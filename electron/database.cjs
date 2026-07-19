const path = require('node:path')
const { DatabaseSync } = require('node:sqlite')

let database

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false

  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  )
}

function isValidTask(task) {
  return (
    task &&
    typeof task === 'object' &&
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.title === 'string' &&
    task.title.trim().length > 0 &&
    typeof task.completed === 'boolean' &&
    typeof task.dueDate === 'string' &&
    isValidDate(task.dueDate) &&
    typeof task.dueTime === 'string' &&
    /^(?:|(?:[01]\d|2[0-3]):[0-5]\d)$/.test(task.dueTime) &&
    ['low', 'normal', 'high'].includes(task.priority) &&
    ['work', 'personal', 'health', 'other'].includes(task.category) &&
    ['none', 'daily', 'weekly', 'monthly'].includes(task.recurrence)
  )
}

function initializeDatabase(userDataPath) {
  if (database) return database

  const databasePath = path.join(userDataPath, 'lifeflow.db')
  database = new DatabaseSync(databasePath)
  database.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL CHECK (length(trim(title)) > 0),
      completed INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0, 1)),
      due_date TEXT NOT NULL,
      due_time TEXT NOT NULL DEFAULT '',
      priority TEXT NOT NULL CHECK (priority IN ('low', 'normal', 'high')),
      category TEXT NOT NULL CHECK (category IN ('work', 'personal', 'health', 'other')),
      recurrence TEXT NOT NULL CHECK (recurrence IN ('none', 'daily', 'weekly', 'monthly')),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) STRICT;
  `)

  return database
}

function closeDatabase() {
  if (!database) return
  database.close()
  database = undefined
}

function listTasks() {
  if (!database) throw new Error('Veritabanı başlatılmadı.')

  const rows = database
    .prepare(`
      SELECT id, title, completed, due_date, due_time, priority, category, recurrence
      FROM tasks
      ORDER BY due_date ASC, due_time ASC
    `)
    .all()

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    completed: Boolean(row.completed),
    dueDate: row.due_date,
    dueTime: row.due_time,
    priority: row.priority,
    category: row.category,
    recurrence: row.recurrence,
  }))
}

function addTask(task) {
  if (!database) throw new Error('Veritabanı başlatılmadı.')
  if (!isValidTask(task)) throw new Error('Geçersiz görev verisi.')

  database
    .prepare(`
      INSERT INTO tasks (
        id, title, completed, due_date, due_time, priority, category, recurrence
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      task.id,
      task.title.trim(),
      task.completed ? 1 : 0,
      task.dueDate,
      task.dueTime,
      task.priority,
      task.category,
      task.recurrence,
    )

  return { ...task, title: task.title.trim() }
}

module.exports = { addTask, closeDatabase, initializeDatabase, listTasks }
