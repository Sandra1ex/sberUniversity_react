import { useState } from "react"
import type { Task } from "entities/task/model/types"
import type { Filter, UseTasksResult } from "./types"
import { mockTasks, FILTERS } from "./consts"

const useTasks = (initial: Task[] = mockTasks): UseTasksResult => {
  const [allTasks, setAllTasks] = useState<Task[]>(initial)
  const [filter, setFilter] = useState<Filter>(FILTERS.ALL)

  const getFilteredTasks = () => {
    if (filter === FILTERS.ALL) {
      return allTasks
    } else if (filter === FILTERS.COMPLETED) {
      return allTasks.filter((task) => task.completed)
    } else {
      return allTasks.filter((task) => !task.completed)
    }
  }

  const removeTask = (id: string) => {
    setAllTasks((prevTasks) => prevTasks.filter((task) => task.id !== id))
  }

  return {
    tasks: getFilteredTasks(),
    filter,
    setFilter,
    removeTask,
  }
}

export default useTasks
