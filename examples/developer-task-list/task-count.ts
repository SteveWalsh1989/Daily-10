export interface Task {
  id: number
  title: string
  status: 'open' | 'done' | 'archived'
}

export function countOpenTasks(tasks: readonly Task[]): number {
  return tasks.filter((task) => task.status !== 'done').length
}

export function describeOpenCount(count: number): string {
  return `${count} open tasks`
}
