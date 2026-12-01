import type { Task } from "entities/task/model/types"
import type { FILTERS } from "./consts"

export type Filter = (typeof FILTERS)[keyof typeof FILTERS]

export interface UseTasksResult {
  tasks: Task[]
  filter: Filter
  setFilter: (filter: Filter) => void
  removeTask: (id: string) => void
}
