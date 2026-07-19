import { useState } from 'react'
import type { Task } from '../types/task.ts'

type CalendarViewProps = {
  tasks: Task[]
}

const weekdays = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']

const toDateKey = (date: Date) => date.toLocaleDateString('sv-SE')

const formatSelectedDate = (date: string) =>
  new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`))

function CalendarView({ tasks }: CalendarViewProps) {
  const today = new Date()
  const [displayedMonth, setDisplayedMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  )
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const year = displayedMonth.getFullYear()
  const month = displayedMonth.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7
  const monthLabel = new Intl.DateTimeFormat('tr-TR', {
    month: 'long',
    year: 'numeric',
  }).format(displayedMonth)

  const changeMonth = (offset: number) => {
    setDisplayedMonth((currentMonth) =>
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1),
    )
    setSelectedDate(null)
  }

  const selectedTasks = selectedDate
    ? tasks.filter((task) => task.dueDate === selectedDate)
    : []

  const calendarDays = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]

  return (
    <section aria-labelledby="calendar-title">
      <div className="content-header">
        <div>
          <h2 id="calendar-title">Takvim</h2>
          <p>{monthLabel}</p>
        </div>
        <div className="calendar-navigation" aria-label="Takvim gezinmesi">
          <button
            aria-label="Önceki ay"
            onClick={() => changeMonth(-1)}
            type="button"
          >
            Önceki
          </button>
          <button
            onClick={() => {
              setDisplayedMonth(
                new Date(today.getFullYear(), today.getMonth(), 1),
              )
              setSelectedDate(toDateKey(today))
            }}
            type="button"
          >
            Bugün
          </button>
          <button
            aria-label="Sonraki ay"
            onClick={() => changeMonth(1)}
            type="button"
          >
            Sonraki
          </button>
        </div>
      </div>

      <div className="calendar" role="grid" aria-label={monthLabel}>
        {weekdays.map((weekday) => (
          <div className="calendar-weekday" role="columnheader" key={weekday}>
            {weekday}
          </div>
        ))}

        {calendarDays.map((day, index) => {
          if (day === null) {
            return <div className="calendar-day is-empty" key={`empty-${index}`} />
          }

          const date = new Date(year, month, day)
          const dateKey = toDateKey(date)
          const taskCount = tasks.filter((task) => task.dueDate === dateKey).length
          const isToday = dateKey === toDateKey(today)

          return (
            <button
              className={`calendar-day${isToday ? ' is-today' : ''}${selectedDate === dateKey ? ' is-selected' : ''}`}
              role="gridcell"
              aria-label={`${day} ${monthLabel}, ${taskCount} görev`}
              aria-pressed={selectedDate === dateKey}
              key={dateKey}
              onClick={() => setSelectedDate(dateKey)}
              type="button"
            >
              <span className="calendar-day-number">{day}</span>
              {taskCount > 0 && (
                <span className="calendar-task-count">{taskCount} görev</span>
              )}
            </button>
          )
        })}
      </div>

      {selectedDate && (
        <section className="selected-day" aria-labelledby="selected-day-title">
          <h3 id="selected-day-title">
            {formatSelectedDate(selectedDate)}
          </h3>
          {selectedTasks.length === 0 ? (
            <p>Bu tarih için görev yok.</p>
          ) : (
            <ul className="task-list" aria-label="Seçilen günün görevleri">
              {selectedTasks.map((task) => (
                <li className="task-item" key={task.id}>
                  <span className="task-summary">
                    <strong>{task.title}</strong>
                    <small>{task.dueTime || 'Saat belirtilmedi'}</small>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </section>
  )
}

export default CalendarView
