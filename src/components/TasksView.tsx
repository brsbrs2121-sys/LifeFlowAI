import { useState } from 'react'
import type { Task } from '../types/task.ts'

type TasksViewProps = {
  tasks: Task[]
}

type TaskFilter = 'all' | 'active' | 'completed'

const filters: Array<{ value: TaskFilter; label: string }> = [
  { value: 'all', label: 'Tümü' },
  { value: 'active', label: 'Aktif' },
  { value: 'completed', label: 'Tamamlandı' },
]

const formatTaskDate = (date: string) =>
  new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`))

function TasksView({ tasks }: TasksViewProps) {
  const [filter, setFilter] = useState<TaskFilter>('all')
  const visibleTasks = tasks
    .filter((task) => {
      if (filter === 'active') return !task.completed
      if (filter === 'completed') return task.completed
      return true
    })
    .toSorted((firstTask, secondTask) =>
      `${firstTask.dueDate}T${firstTask.dueTime || '23:59'}`.localeCompare(
        `${secondTask.dueDate}T${secondTask.dueTime || '23:59'}`,
      ),
    )

  return (
    <section aria-labelledby="tasks-title">
      <div className="content-header">
        <div>
          <h2 id="tasks-title">Görevler</h2>
          <p>Tüm görevlerini tek bir yerde görüntüle.</p>
        </div>
      </div>

      {tasks.length > 0 && (
        <div className="segmented-control" aria-label="Görev filtresi">
          {filters.map((item) => (
            <button
              className={filter === item.value ? 'is-selected' : undefined}
              aria-pressed={filter === item.value}
              key={item.value}
              onClick={() => setFilter(item.value)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>Henüz görev yok</h3>
          <p>İlk görevini Bugün ekranından ekleyebilirsin.</p>
        </div>
      ) : visibleTasks.length === 0 ? (
        <div className="empty-state compact">
          <h3>Bu filtrede görev yok</h3>
          <p>Başka bir görev filtresi seçebilirsin.</p>
        </div>
      ) : (
        <ul className="task-list" aria-label="Tüm görevler">
          {visibleTasks.map((task) => (
            <li
              className={`task-item${task.completed ? ' is-completed' : ''}`}
              key={task.id}
            >
              <span className="task-summary">
                <strong>{task.title}</strong>
                <small>
                  {formatTaskDate(task.dueDate)}
                  {task.dueTime && ` · ${task.dueTime}`}
                </small>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default TasksView
