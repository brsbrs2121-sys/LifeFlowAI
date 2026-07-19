export type TaskPriority = 'low' | 'normal' | 'high'
export type TaskCategory = 'work' | 'personal' | 'health' | 'other'
export type TaskRecurrence = 'none' | 'daily' | 'weekly' | 'monthly'

export type Task = {
  id: string
  title: string
  completed: boolean
  dueDate: string
  dueTime: string
  priority: TaskPriority
  category: TaskCategory
  recurrence: TaskRecurrence
}

export type TaskInput = Omit<Task, 'id' | 'completed'>
