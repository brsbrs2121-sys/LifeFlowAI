import { useState } from 'react'
import type {
  Task,
  TaskCategory,
  TaskInput,
  TaskPriority,
  TaskRecurrence,
} from '../types/task.ts'
import TaskForm from './TaskForm.tsx'

const priorityLabels: Record<TaskPriority, string> = {
  low: 'Düşük',
  normal: 'Normal',
  high: 'Yüksek',
}

const categoryLabels: Record<TaskCategory, string> = {
  work: 'İş',
  personal: 'Kişisel',
  health: 'Sağlık',
  other: 'Diğer',
}

const recurrenceLabels: Record<TaskRecurrence, string> = {
  none: 'Tekrarlamaz',
  daily: 'Her gün',
  weekly: 'Her hafta',
  monthly: 'Her ay',
}

const formatTaskDate = (date: string) =>
  new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
  }).format(new Date(`${date}T00:00:00`))

type TodayViewProps = {
  tasks: Task[]
  onAddTask: (task: TaskInput) => void
  onUpdateTask: (taskId: string, task: TaskInput) => void
  onToggleTask: (taskId: string) => void
  onDeleteTask: (taskId: string) => void
}

function TodayView({
  tasks,
  onAddTask,
  onUpdateTask,
  onToggleTask,
  onDeleteTask,
}: TodayViewProps) {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null)
  const editingTask = tasks.find((task) => task.id === editingTaskId)

  const closeForm = () => {
    setEditingTaskId(null)
    setIsFormOpen(false)
  }

  const submitTask = (taskInput: TaskInput) => {
    if (editingTaskId) onUpdateTask(editingTaskId, taskInput)
    else onAddTask(taskInput)
    closeForm()
  }

  return (
    <section aria-labelledby="today-title">
      <div className="content-header">
        <div>
          <h2 id="today-title">Bugün</h2>
          <p>Günlük planın burada görüntülenecek.</p>
        </div>
        <button
          className="primary-button"
          onClick={() => {
            setEditingTaskId(null)
            setIsFormOpen(true)
          }}
          type="button"
        >
          Yeni Görev
        </button>
      </div>

      {isFormOpen && (
        <TaskForm
          key={editingTaskId ?? 'new'}
          task={editingTask}
          onSubmit={submitTask}
          onCancel={closeForm}
        />
      )}

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>Bugün için görev yok</h3>
          <p>Gününü planlamak için ilk görevini ekleyebilirsin.</p>
        </div>
      ) : (
        <ul className="task-list" aria-label="Bugünün görevleri">
          {tasks.map((task) => (
            <li
              className={`task-item${task.completed ? ' is-completed' : ''}`}
              key={task.id}
            >
              <label>
                <input
                  checked={task.completed}
                  onChange={() => onToggleTask(task.id)}
                  type="checkbox"
                />
                <span>
                  <strong>{task.title}</strong>
                  <small>
                    {formatTaskDate(task.dueDate)}
                    {task.dueTime && ` · ${task.dueTime}`}
                    {task.recurrence !== 'none' &&
                      ` · ${recurrenceLabels[task.recurrence]}`}
                  </small>
                </span>
              </label>
              <span className={`priority-badge priority-${task.priority}`}>
                {priorityLabels[task.priority]}
              </span>
              <span className="category-badge">
                {categoryLabels[task.category]}
              </span>
              <div className="task-actions">
                <button
                  className="edit-button"
                  aria-label={`${task.title} görevini düzenle`}
                  onClick={() => {
                    setEditingTaskId(task.id)
                    setIsFormOpen(true)
                  }}
                  type="button"
                >
                  Düzenle
                </button>
                <button
                  className="delete-button"
                  aria-label={`${task.title} görevini sil`}
                  onClick={() => onDeleteTask(task.id)}
                  type="button"
                >
                  Sil
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default TodayView
