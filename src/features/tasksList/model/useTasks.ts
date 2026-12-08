import { useCallback, useMemo, useState } from "react"
import type { Task } from "entities/task"
import type { Filter, UseTasksResult } from "./types"
import { mockTasks, FILTERS } from "./consts"

export const useTasks = (initial: Task[] = mockTasks): UseTasksResult => {
  const [allTasks, setAllTasks] = useState<Task[]>(initial)
  const [filter, setFilter] = useState<Filter>(FILTERS.ALL)

  const filteredTasks = useMemo(() => {
    if (filter === FILTERS.ALL) {
      return allTasks
    } else if (filter === FILTERS.COMPLETED) {
      return allTasks.filter((task) => task.completed)
    } else {
      return allTasks.filter((task) => !task.completed)
    }
  }, [filter, allTasks])

  const removeTask = useCallback((id: string) => {
    setAllTasks((prevTasks) => prevTasks.filter((task) => task.id !== id))
  }, [])

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
  }
}
