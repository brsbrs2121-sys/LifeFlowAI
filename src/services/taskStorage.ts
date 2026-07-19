import type { Task } from '../types/task.ts'

const STORAGE_KEY = 'lifeflow.tasks'

const isTask = (value: unknown): value is Task => {
  if (!value || typeof value !== 'object') return false

  const task = value as Record<string, unknown>
  return (
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.completed === 'boolean' &&
    typeof task.dueDate === 'string' &&
    typeof task.dueTime === 'string' &&
    ['low', 'normal', 'high'].includes(String(task.priority)) &&
    ['work', 'personal', 'health', 'other'].includes(String(task.category)) &&
    ['none', 'daily', 'weekly', 'monthly'].includes(String(task.recurrence))
  )
}

export function loadTasks(): Task[] {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY)
    if (!storedTasks) return []

    const parsedTasks: unknown = JSON.parse(storedTasks)
    return Array.isArray(parsedTasks) ? parsedTasks.filter(isTask) : []
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // Depolama kullanılamıyorsa uygulama geçici bellekle çalışmaya devam eder.
  }
}
