import { useEffect, useState } from 'react'
import './App.css'
import AppHeader from './components/AppHeader.tsx'
import Sidebar, { type NavigationItem } from './components/Sidebar.tsx'
import TodayView from './components/TodayView.tsx'
import TasksView from './components/TasksView.tsx'
import CalendarView from './components/CalendarView.tsx'
import StatisticsView from './components/StatisticsView.tsx'
import type { Task, TaskInput } from './types/task.ts'
import { loadTasks, saveTasks } from './services/taskStorage.ts'

const pageContent: Record<NavigationItem, { title: string; description: string }> = {
  today: {
    title: 'Bugün',
    description: 'Günlük planın burada görüntülenecek.',
  },
  calendar: {
    title: 'Takvim',
    description: 'Günlük, haftalık ve aylık planlarını görüntüle.',
  },
  tasks: {
    title: 'Görevler',
    description: 'Görevlerini oluştur, düzenle ve takip et.',
  },
  statistics: {
    title: 'İstatistikler',
    description: 'Tamamlanan görevlerini ve ilerlemeni incele.',
  },
}

function App() {
  const [selectedItem, setSelectedItem] = useState<NavigationItem>('today')
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const currentPage = pageContent[selectedItem]

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = (taskInput: TaskInput) => {
    setTasks((currentTasks) => [
      ...currentTasks,
      { ...taskInput, id: crypto.randomUUID(), completed: false },
    ])
  }

  const updateTask = (taskId: string, taskInput: TaskInput) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, ...taskInput } : task,
      ),
    )
  }

  const toggleTask = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const deleteTask = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  return (
    <div className="app">
      <AppHeader />
      <div className="app-layout">
        <Sidebar selectedItem={selectedItem} onSelect={setSelectedItem} />
        <main className="app-content">
          {selectedItem === 'today' ? (
            <TodayView
              tasks={tasks}
              onAddTask={addTask}
              onUpdateTask={updateTask}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
            />
          ) : selectedItem === 'tasks' ? (
            <TasksView tasks={tasks} />
          ) : selectedItem === 'calendar' ? (
            <CalendarView tasks={tasks} />
          ) : selectedItem === 'statistics' ? (
            <StatisticsView tasks={tasks} />
          ) : (
            <>
              <h2>{currentPage.title}</h2>
              <p>{currentPage.description}</p>
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
