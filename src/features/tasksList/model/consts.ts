import type { Task } from "entities/task/model/types"

export const mockTasks: Task[] = [
  { id: "1", title: "Задача 1", completed: false },
  { id: "2", title: "Задача 2", completed: true },
  { id: "3", title: "Задача 3", completed: false },
]

export const FILTERS = {
  ALL: "all",
  COMPLETED: "completed",
  INCOMPLETE: "incomplete",
} as const

export const FILTER_OPTIONS = [
  { value: FILTERS.ALL, label: "Все" },
  { value: FILTERS.COMPLETED, label: "Выполненные" },
  { value: FILTERS.INCOMPLETE, label: "Невыполненные" },
] as const

export const EMPTY_TEXT = "Задач нет"
