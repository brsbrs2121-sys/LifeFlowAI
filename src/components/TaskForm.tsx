import { type FormEvent, useState } from 'react'
import type {
  Task,
  TaskCategory,
  TaskInput,
  TaskPriority,
  TaskRecurrence,
} from '../types/task.ts'

type TaskFormProps = {
  task?: Task
  onSubmit: (task: TaskInput) => void
  onCancel: () => void
}

const getTodayValue = () => new Date().toLocaleDateString('sv-SE')

function TaskForm({ task, onSubmit, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [dueDate, setDueDate] = useState(task?.dueDate ?? getTodayValue())
  const [dueTime, setDueTime] = useState(task?.dueTime ?? '')
  const [priority, setPriority] = useState<TaskPriority>(
    task?.priority ?? 'normal',
  )
  const [category, setCategory] = useState<TaskCategory>(
    task?.category ?? 'personal',
  )
  const [recurrence, setRecurrence] = useState<TaskRecurrence>(
    task?.recurrence ?? 'none',
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    onSubmit({
      title: trimmedTitle,
      dueDate,
      dueTime,
      priority,
      category,
      recurrence,
    })
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="task-title">Görev adı</label>
      <input
        id="task-title"
        name="title"
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Örneğin: Haftalık planı hazırla"
        type="text"
        value={title}
        autoFocus
      />
      <div className="task-form-row">
        <div>
          <label htmlFor="task-date">Tarih</label>
          <input
            id="task-date"
            name="date"
            onChange={(event) => setDueDate(event.target.value)}
            required
            type="date"
            value={dueDate}
          />
        </div>
        <div>
          <label htmlFor="task-time">Saat</label>
          <input
            id="task-time"
            name="time"
            onChange={(event) => setDueTime(event.target.value)}
            type="time"
            value={dueTime}
          />
        </div>
      </div>
      <div>
        <label htmlFor="task-priority">Öncelik</label>
        <select
          id="task-priority"
          name="priority"
          onChange={(event) => setPriority(event.target.value as TaskPriority)}
          value={priority}
        >
          <option value="low">Düşük</option>
          <option value="normal">Normal</option>
          <option value="high">Yüksek</option>
        </select>
      </div>
      <div>
        <label htmlFor="task-category">Kategori</label>
        <select
          id="task-category"
          name="category"
          onChange={(event) => setCategory(event.target.value as TaskCategory)}
          value={category}
        >
          <option value="work">İş</option>
          <option value="personal">Kişisel</option>
          <option value="health">Sağlık</option>
          <option value="other">Diğer</option>
        </select>
      </div>
      <div>
        <label htmlFor="task-recurrence">Tekrar</label>
        <select
          id="task-recurrence"
          name="recurrence"
          onChange={(event) =>
            setRecurrence(event.target.value as TaskRecurrence)
          }
          value={recurrence}
        >
          <option value="none">Tekrarlamaz</option>
          <option value="daily">Her gün</option>
          <option value="weekly">Her hafta</option>
          <option value="monthly">Her ay</option>
        </select>
      </div>
      <div className="task-form-actions">
        <button className="secondary-button" onClick={onCancel} type="button">
          İptal
        </button>
        <button className="primary-button" type="submit">
          {task ? 'Güncelle' : 'Kaydet'}
        </button>
      </div>
    </form>
  )
}

export default TaskForm
