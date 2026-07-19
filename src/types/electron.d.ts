import type { Task } from './task.ts'

type LifeFlowApi = {
  tasks: {
    add: (task: Task) => Promise<Task>
    list: () => Promise<Task[]>
  }
}

declare global {
  interface Window {
    lifeFlow?: LifeFlowApi
  }
}

export {}
