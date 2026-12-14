import { useCallback, useEffect, useMemo, useState } from "react"
import { useGetTasksQuery } from "entities/task"
import type { Task } from "entities/task"
import type { Filter, UseTasksResult } from "./types"
import { FILTERS } from "./consts"

export const useTasks = (): UseTasksResult => {
  const { data, isError, isLoading } = useGetTasksQuery()
  const [allTasks, setAllTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<Filter>(FILTERS.ALL)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    if (data && !isInitialized) {
      setAllTasks(data)
      setIsInitialized(true)
    }
  }, [data, isInitialized])

  const filteredTasks = useMemo(() => {
    if (filter === FILTERS.ALL) {
      return allTasks
    } else if (filter === FILTERS.COMPLETED) {
      return allTasks.filter((task) => task.completed)
    } else {
      return allTasks.filter((task) => !task.completed)
    }
  }, [filter, allTasks])

  const removeTask = useCallback((id: number) => {
    setAllTasks((prevTasks) => prevTasks.filter((task) => task.id !== id))
  }, [])

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
    isError,
    isLoading: isLoading || (!isError && !isInitialized),
  }
}
